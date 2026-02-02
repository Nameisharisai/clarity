import React from 'react';
import { UserTier } from '../types';

interface ZenLayoutProps {
  children: React.ReactNode;
  title?: string;
  onGoHome?: () => void;
  isHome?: boolean;
  tier?: UserTier;
  placementMode?: boolean;
  onOpenProfile?: () => void;
}

// Professional Text-Only Logo (LeetCode style)
const ClarityLogo: React.FC<{ tier?: UserTier }> = ({ tier }) => (
  <div className="flex items-center">
    <span className={`text-2xl font-black tracking-tight ${
      tier === UserTier.ELITE 
        ? 'bg-gradient-to-r from-amber-400 via-orange-500 to-amber-400 bg-clip-text text-transparent' 
        : 'text-white'
    }`}>
      clarity
    </span>
    {tier === UserTier.ELITE && (
      <span className="ml-1.5 px-1.5 py-0.5 bg-gradient-to-r from-amber-500 to-orange-500 text-[8px] font-black text-black rounded uppercase tracking-wider">
        PRO
      </span>
    )}
  </div>
);

// User Avatar Icon
const UserAvatarIcon: React.FC<{ tier?: UserTier }> = ({ tier }) => (
  <div className={`w-8 h-8 rounded-full flex items-center justify-center border-2 ${
    tier === UserTier.ELITE 
      ? 'bg-amber-500/20 border-amber-500' 
      : tier === UserTier.PRO 
      ? 'bg-[#B2BEB5]/20 border-[#B2BEB5]'
      : 'bg-[#2D2D2D] border-[#475569]'
  }`}>
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={
      tier === UserTier.ELITE ? 'text-amber-500' : tier === UserTier.PRO ? 'text-[#B2BEB5]' : 'text-[#475569]'
    }>
      <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
      <circle cx="12" cy="7" r="4"></circle>
    </svg>
  </div>
);

export const ZenLayout: React.FC<ZenLayoutProps> = ({ children, title, onGoHome, isHome, tier, placementMode, onOpenProfile }) => {
  return (
    <div className="min-h-screen bg-[#100C08] text-white flex flex-col items-center p-6 md:p-12 selection:bg-[#B2BEB5] selection:text-[#100C08]">
      <header className="w-full max-w-5xl flex justify-between items-center mb-12 border-b border-[#2D2D2D] pb-6">
        <div className="flex items-center gap-8">
          <ClarityLogo tier={tier} />
          {!isHome && onGoHome && (
            <button 
              onClick={onGoHome}
              className="px-4 py-2 border border-[#2D2D2D] rounded text-[10px] font-bold text-[#475569] hover:text-[#B2BEB5] hover:border-[#B2BEB5] transition-all uppercase tracking-widest font-mono group"
            >
              <span className="group-hover:-translate-x-1 transition-transform inline-block mr-2">←</span> 
              BACK TO HOME
            </button>
          )}
        </div>
        <div className="flex items-center gap-4">
          {placementMode && (
             <div className="flex items-center gap-2 px-3 py-1 bg-[#B2BEB5]/10 border border-[#B2BEB5]/30 rounded-full animate-pulse">
                <div className={`w-1.5 h-1.5 rounded-full ${tier === UserTier.ELITE ? 'bg-amber-500' : 'bg-[#B2BEB5]'}`}></div>
                <span className={`text-[8px] font-bold uppercase tracking-widest ${tier === UserTier.ELITE ? 'text-amber-500' : 'text-[#B2BEB5]'}`}>
                  Placement Mode Active
                </span>
             </div>
          )}
          {title && (
            <span className="text-[10px] font-bold text-[#B2BEB5] uppercase tracking-[0.2em] bg-[#1C1C1C] px-4 py-1.5 rounded-full border border-[#2D2D2D]">
              {title}
            </span>
          )}
          {onOpenProfile && (
            <button
              onClick={onOpenProfile}
              className="hover:scale-105 transition-transform"
              title="View Profile"
            >
              <UserAvatarIcon tier={tier} />
            </button>
          )}
        </div>
      </header>
      <main className="w-full max-w-5xl flex-grow flex flex-col">
        {children}
      </main>
      <footer className="mt-20 pb-8 text-[10px] text-[#475569] uppercase tracking-[0.4em] text-center font-bold">
        Terminal Online • Thinking Mode Active
      </footer>
    </div>
  );
};