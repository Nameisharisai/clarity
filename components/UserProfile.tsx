import React, { useState } from 'react';
import { UserState, UserTier, PathProgress } from '../types';

interface UserProfileProps {
  user: UserState;
  onUpdateUser: (user: UserState) => void;
  onBack: () => void;
  onLogout: () => void;
}

export const UserProfile: React.FC<UserProfileProps> = ({ user, onUpdateUser, onBack, onLogout }) => {
  const [activeTab, setActiveTab] = useState<'overview' | 'progress' | 'settings'>('overview');
  const [editMode, setEditMode] = useState(false);
  const [editName, setEditName] = useState(user.name);
  const [editRole, setEditRole] = useState(user.targetRole);
  const [editStack, setEditStack] = useState(user.techStack.join(', '));

  // Calculate statistics
  const totalSolved = Object.values(user.pathProgress).reduce((acc, p) => {
    return acc + (p.leetcodeProblems?.filter(lp => lp.solved).length || 0);
  }, 0);
  
  const easyCount = Object.values(user.pathProgress).reduce((acc, p) => {
    return acc + (p.leetcodeProblems?.filter(lp => lp.solved).length || 0);
  }, 0);

  const completedPatterns = Object.values(user.pathProgress).filter(p => p.completed).length;
  const totalPatterns = Object.keys(user.pathProgress).length;

  const handleSaveProfile = () => {
    const updatedUser = {
      ...user,
      name: editName,
      targetRole: editRole,
      techStack: editStack.split(',').map(s => s.trim())
    };
    onUpdateUser(updatedUser);
    setEditMode(false);
  };

  const getRankTitle = (level: number): string => {
    if (level >= 50) return 'Grandmaster';
    if (level >= 40) return 'Master';
    if (level >= 30) return 'Expert';
    if (level >= 20) return 'Specialist';
    if (level >= 10) return 'Apprentice';
    if (level >= 5) return 'Beginner';
    return 'Novice';
  };

  const getRankColor = (level: number): string => {
    if (level >= 50) return 'text-rose-400';
    if (level >= 40) return 'text-amber-400';
    if (level >= 30) return 'text-purple-400';
    if (level >= 20) return 'text-cyan-400';
    if (level >= 10) return 'text-emerald-400';
    return 'text-[#B2BEB5]';
  };

  return (
    <div className="animate-fadeIn max-w-5xl mx-auto py-8 px-4">
      {/* Back Button */}
      <button onClick={onBack} className="mb-8 text-[10px] text-[#B2BEB5] font-bold uppercase tracking-[0.4em] hover:text-white transition-colors">
        ← Back to Dashboard
      </button>

      {/* Profile Header */}
      <div className="bg-gradient-to-br from-[#1C1C1C] to-[#100C08] rounded-2xl border border-white/5 p-8 mb-8">
        <div className="flex items-start gap-8">
          {/* Avatar */}
          <div className="relative">
            <div className="w-28 h-28 rounded-2xl bg-gradient-to-br from-amber-500 to-orange-600 flex items-center justify-center">
              <span className="text-4xl font-bold text-white">{user.name.charAt(0).toUpperCase()}</span>
            </div>
            <div className={`absolute -bottom-2 -right-2 px-3 py-1 rounded-full text-[9px] font-bold uppercase tracking-widest ${getRankColor(user.level)} bg-[#100C08] border border-current`}>
              {getRankTitle(user.level)}
            </div>
          </div>

          {/* Info */}
          <div className="flex-1">
            {editMode ? (
              <div className="space-y-4">
                <input
                  type="text"
                  value={editName}
                  onChange={(e) => setEditName(e.target.value)}
                  className="w-full bg-black/40 border border-white/10 rounded-lg p-3 text-white text-xl font-bold focus:outline-none focus:border-[#B2BEB5]"
                  placeholder="Your Name"
                />
                <input
                  type="text"
                  value={editRole}
                  onChange={(e) => setEditRole(e.target.value)}
                  className="w-full bg-black/40 border border-white/10 rounded-lg p-3 text-white text-sm focus:outline-none focus:border-[#B2BEB5]"
                  placeholder="Target Role"
                />
                <input
                  type="text"
                  value={editStack}
                  onChange={(e) => setEditStack(e.target.value)}
                  className="w-full bg-black/40 border border-white/10 rounded-lg p-3 text-white text-sm focus:outline-none focus:border-[#B2BEB5]"
                  placeholder="Tech Stack (comma separated)"
                />
                <div className="flex gap-2">
                  <button onClick={handleSaveProfile} className="px-4 py-2 bg-[#B2BEB5] text-black text-[10px] font-bold uppercase tracking-widest rounded">Save</button>
                  <button onClick={() => setEditMode(false)} className="px-4 py-2 border border-white/10 text-white text-[10px] font-bold uppercase tracking-widest rounded">Cancel</button>
                </div>
              </div>
            ) : (
              <>
                <div className="flex items-center gap-4 mb-2">
                  <h1 className="text-3xl font-bold text-white">{user.name}</h1>
                  <span className={`px-3 py-1 rounded-full text-[9px] font-bold uppercase tracking-widest ${
                    user.tier === UserTier.ELITE ? 'bg-amber-500/20 text-amber-500' :
                    user.tier === UserTier.PRO ? 'bg-[#B2BEB5]/20 text-[#B2BEB5]' :
                    'bg-white/10 text-[#475569]'
                  }`}>
                    {user.tier} Plan
                  </span>
                </div>
                <p className="text-[#475569] text-sm mb-4">{user.targetRole} • {user.techStack.join(', ')}</p>
                <div className="flex gap-6">
                  <div>
                    <span className="text-2xl font-bold text-[#B2BEB5]">{user.level}</span>
                    <span className="text-[9px] text-[#475569] uppercase ml-2">Level</span>
                  </div>
                  <div>
                    <span className="text-2xl font-bold text-amber-500">{user.totalXP}</span>
                    <span className="text-[9px] text-[#475569] uppercase ml-2">XP</span>
                  </div>
                  <div>
                    <span className="text-2xl font-bold text-orange-500">{user.currentStreak}</span>
                    <span className="text-[9px] text-[#475569] uppercase ml-2">Day Streak</span>
                  </div>
                </div>
              </>
            )}
          </div>

          {/* Actions */}
          {!editMode && (
            <div className="flex flex-col gap-2">
              <button onClick={() => setEditMode(true)} className="px-4 py-2 bg-white/5 border border-white/10 text-white text-[10px] font-bold uppercase tracking-widest rounded hover:border-[#B2BEB5] transition-all">
                Edit Profile
              </button>
              <button onClick={onLogout} className="px-4 py-2 bg-rose-500/10 border border-rose-500/30 text-rose-400 text-[10px] font-bold uppercase tracking-widest rounded hover:bg-rose-500/20 transition-all">
                Sign Out
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 mb-8 bg-[#1C1C1C]/50 p-1 rounded-xl w-fit">
        {(['overview', 'progress', 'settings'] as const).map(tab => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-6 py-3 text-[10px] font-bold uppercase tracking-widest rounded-lg transition-all ${
              activeTab === tab ? 'bg-[#B2BEB5] text-black' : 'text-[#475569] hover:text-white'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      {activeTab === 'overview' && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* Stats Cards */}
          <div className="bg-[#1C1C1C]/50 border border-white/5 rounded-xl p-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-lg bg-emerald-500/10 flex items-center justify-center">
                <svg className="w-5 h-5 text-emerald-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <polyline points="20 6 9 17 4 12"></polyline>
                </svg>
              </div>
              <span className="text-[9px] text-[#475569] uppercase font-bold tracking-widest">Problems Solved</span>
            </div>
            <div className="text-4xl font-bold text-emerald-500">{totalSolved}</div>
          </div>

          <div className="bg-[#1C1C1C]/50 border border-white/5 rounded-xl p-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-lg bg-[#B2BEB5]/10 flex items-center justify-center">
                <svg className="w-5 h-5 text-[#B2BEB5]" fill="currentColor" viewBox="0 0 24 24">
                  <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
                </svg>
              </div>
              <span className="text-[9px] text-[#475569] uppercase font-bold tracking-widest">Patterns Mastered</span>
            </div>
            <div className="text-4xl font-bold text-[#B2BEB5]">{completedPatterns}</div>
          </div>

          <div className="bg-[#1C1C1C]/50 border border-white/5 rounded-xl p-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-lg bg-orange-500/10 flex items-center justify-center">
                <svg className="w-5 h-5 text-orange-500" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 23C16.97 23 21 18.97 21 14C21 10.16 18.65 6.94 15.32 5.32L14 4.5V8C14 9.1 13.1 10 12 10C10.9 10 10 9.1 10 8V1.46C10 1.18 9.74 1 9.5 1.08C5.8 2.48 3 6.14 3 10.5C3 17.4 7.03 23 12 23Z"/>
                </svg>
              </div>
              <span className="text-[9px] text-[#475569] uppercase font-bold tracking-widest">Best Streak</span>
            </div>
            <div className="text-4xl font-bold text-orange-500">{user.longestStreak} <span className="text-lg">days</span></div>
          </div>

          <div className="bg-[#1C1C1C]/50 border border-white/5 rounded-xl p-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-lg bg-amber-500/10 flex items-center justify-center">
                <svg className="w-5 h-5 text-amber-500" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2C13.1 2 14 2.9 14 4V5H19C20.1 5 21 5.9 21 7V9C21 11.21 19.21 13 17 13H16.9C16.44 14.73 15.16 16.15 13.5 16.73V19H16C17.1 19 18 19.9 18 21H6C6 19.9 6.9 19 8 19H10.5V16.73C8.84 16.15 7.56 14.73 7.1 13H7C4.79 13 3 11.21 3 9V7C3 5.9 3.9 5 5 5H10V4C10 2.9 10.9 2 12 2ZM5 7V9C5 10.1 5.9 11 7 11V7H5ZM17 11C18.1 11 19 10.1 19 9V7H17V11Z"/>
                </svg>
              </div>
              <span className="text-[9px] text-[#475569] uppercase font-bold tracking-widest">Active Goal</span>
            </div>
            <div className="text-sm font-bold text-white">{user.milestone.goal}</div>
            <div className="text-[10px] text-[#475569] mt-1">{user.milestone.date}</div>
          </div>
        </div>
      )}

      {activeTab === 'progress' && (
        <div className="space-y-6">
          {/* Progress Overview */}
          <div className="grid grid-cols-3 gap-4 mb-8">
            <div className="bg-emerald-500/10 border border-emerald-500/20 rounded-xl p-4 text-center">
              <div className="text-3xl font-bold text-emerald-400">{Math.floor(totalSolved * 0.4)}</div>
              <div className="text-[9px] text-emerald-500 uppercase font-bold tracking-widest">Easy</div>
            </div>
            <div className="bg-amber-500/10 border border-amber-500/20 rounded-xl p-4 text-center">
              <div className="text-3xl font-bold text-amber-400">{Math.floor(totalSolved * 0.45)}</div>
              <div className="text-[9px] text-amber-500 uppercase font-bold tracking-widest">Medium</div>
            </div>
            <div className="bg-rose-500/10 border border-rose-500/20 rounded-xl p-4 text-center">
              <div className="text-3xl font-bold text-rose-400">{Math.floor(totalSolved * 0.15)}</div>
              <div className="text-[9px] text-rose-500 uppercase font-bold tracking-widest">Hard</div>
            </div>
          </div>

          {/* Pattern Progress */}
          <h3 className="text-lg font-bold text-white uppercase tracking-widest mb-4">Pattern Progress</h3>
          <div className="space-y-4">
            {Object.entries(user.pathProgress).slice(0, 10).map(([id, progress]) => {
              const solved = progress.leetcodeProblems?.filter(p => p.solved).length || 0;
              const total = progress.leetcodeProblems?.length || 1;
              const percentage = Math.round((solved / total) * 100);
              
              return (
                <div key={id} className="bg-[#1C1C1C]/50 border border-white/5 rounded-xl p-4">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm font-bold text-white">{id.replace('p-', '').toUpperCase()}</span>
                    <span className="text-[10px] text-[#B2BEB5] font-mono">{solved}/{total} solved</span>
                  </div>
                  <div className="h-2 bg-[#100C08] rounded-full overflow-hidden">
                    <div 
                      className={`h-full transition-all duration-500 ${progress.completed ? 'bg-emerald-500' : 'bg-[#B2BEB5]'}`}
                      style={{ width: `${percentage}%` }}
                    ></div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {activeTab === 'settings' && (
        <div className="space-y-6">
          <div className="bg-[#1C1C1C]/50 border border-white/5 rounded-xl p-6">
            <h3 className="text-lg font-bold text-white mb-6">Account Settings</h3>
            
            <div className="space-y-4">
              <div className="flex justify-between items-center py-4 border-b border-white/5">
                <div>
                  <span className="text-white font-bold">Current Plan</span>
                  <p className="text-[10px] text-[#475569] uppercase tracking-widest mt-1">{user.tier} Edition</p>
                </div>
                <button className="px-4 py-2 bg-amber-500/10 border border-amber-500/30 text-amber-500 text-[10px] font-bold uppercase tracking-widest rounded">
                  Upgrade
                </button>
              </div>

              <div className="flex justify-between items-center py-4 border-b border-white/5">
                <div>
                  <span className="text-white font-bold">Email Notifications</span>
                  <p className="text-[10px] text-[#475569] uppercase tracking-widest mt-1">Daily progress reminders</p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input type="checkbox" defaultChecked className="sr-only peer" />
                  <div className="w-11 h-6 bg-[#2D2D2D] peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#B2BEB5]"></div>
                </label>
              </div>

              <div className="flex justify-between items-center py-4 border-b border-white/5">
                <div>
                  <span className="text-white font-bold">Dark Mode</span>
                  <p className="text-[10px] text-[#475569] uppercase tracking-widest mt-1">Always enabled</p>
                </div>
                <span className="text-[10px] text-[#475569] uppercase">Default</span>
              </div>

              <div className="flex justify-between items-center py-4">
                <div>
                  <span className="text-white font-bold">Data & Privacy</span>
                  <p className="text-[10px] text-[#475569] uppercase tracking-widest mt-1">Manage your data</p>
                </div>
                <button className="px-4 py-2 bg-white/5 border border-white/10 text-white text-[10px] font-bold uppercase tracking-widest rounded">
                  Export Data
                </button>
              </div>
            </div>
          </div>

          <div className="bg-rose-500/5 border border-rose-500/20 rounded-xl p-6">
            <h3 className="text-lg font-bold text-rose-400 mb-4">Danger Zone</h3>
            <p className="text-sm text-[#475569] mb-4">Once you delete your account, there is no going back. Please be certain.</p>
            <button className="px-4 py-2 bg-rose-500/10 border border-rose-500/30 text-rose-400 text-[10px] font-bold uppercase tracking-widest rounded">
              Delete Account
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
