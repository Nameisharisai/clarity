import React, { useState } from 'react';

interface LoginPageProps {
  onLogin: (email: string, password: string, isNewUser: boolean) => void;
  onGuestAccess: () => void;
}

export const LoginPage: React.FC<LoginPageProps> = ({ onLogin, onGuestAccess }) => {
  const [isSignUp, setIsSignUp] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [name, setName] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!email || !password) {
      setError('Please fill in all fields');
      return;
    }

    if (!email.includes('@')) {
      setError('Please enter a valid email');
      return;
    }

    if (password.length < 6) {
      setError('Password must be at least 6 characters');
      return;
    }

    if (isSignUp && password !== confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    setIsLoading(true);
    
    // Simulate API call
    setTimeout(() => {
      setIsLoading(false);
      onLogin(email, password, isSignUp);
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-[#100C08] flex items-center justify-center px-6">
      {/* Background Pattern */}
      <div className="fixed inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 25% 25%, #B2BEB5 1px, transparent 1px),
                           radial-gradient(circle at 75% 75%, #B2BEB5 1px, transparent 1px)`,
          backgroundSize: '50px 50px'
        }}></div>
      </div>

      <div className="relative z-10 w-full max-w-md">
        {/* Logo */}
        <div className="flex flex-col items-center mb-12">
          <h1 className="text-5xl font-black text-white tracking-tight mb-2">clarity</h1>
          <p className="text-[10px] text-[#475569] uppercase tracking-[0.4em]">Master Your Interview Journey</p>
        </div>

        {/* Login Card */}
        <div className="bg-[#1C1C1C]/80 backdrop-blur-xl border border-white/5 rounded-2xl p-8">
          <div className="flex mb-8">
            <button
              onClick={() => { setIsSignUp(false); setError(''); }}
              className={`flex-1 py-3 text-[10px] font-bold uppercase tracking-widest border-b-2 transition-all ${
                !isSignUp ? 'text-[#B2BEB5] border-[#B2BEB5]' : 'text-[#475569] border-transparent hover:text-white'
              }`}
            >
              Sign In
            </button>
            <button
              onClick={() => { setIsSignUp(true); setError(''); }}
              className={`flex-1 py-3 text-[10px] font-bold uppercase tracking-widest border-b-2 transition-all ${
                isSignUp ? 'text-[#B2BEB5] border-[#B2BEB5]' : 'text-[#475569] border-transparent hover:text-white'
              }`}
            >
              Create Account
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            {isSignUp && (
              <div>
                <label className="block text-[9px] text-[#475569] uppercase tracking-widest font-bold mb-2">Full Name</label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full bg-black/40 border border-white/10 rounded-xl p-4 text-white text-sm focus:outline-none focus:border-[#B2BEB5] transition-all"
                  placeholder="John Doe"
                />
              </div>
            )}

            <div>
              <label className="block text-[9px] text-[#475569] uppercase tracking-widest font-bold mb-2">Email Address</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-black/40 border border-white/10 rounded-xl p-4 text-white text-sm focus:outline-none focus:border-[#B2BEB5] transition-all"
                placeholder="your@email.com"
              />
            </div>

            <div>
              <label className="block text-[9px] text-[#475569] uppercase tracking-widest font-bold mb-2">Password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-black/40 border border-white/10 rounded-xl p-4 text-white text-sm focus:outline-none focus:border-[#B2BEB5] transition-all"
                placeholder="••••••••"
              />
            </div>

            {isSignUp && (
              <div>
                <label className="block text-[9px] text-[#475569] uppercase tracking-widest font-bold mb-2">Confirm Password</label>
                <input
                  type="password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className="w-full bg-black/40 border border-white/10 rounded-xl p-4 text-white text-sm focus:outline-none focus:border-[#B2BEB5] transition-all"
                  placeholder="••••••••"
                />
              </div>
            )}

            {error && (
              <div className="p-4 bg-rose-500/10 border border-rose-500/30 rounded-xl">
                <p className="text-rose-400 text-xs font-medium">{error}</p>
              </div>
            )}

            <button
              type="submit"
              disabled={isLoading}
              className="w-full py-4 bg-[#B2BEB5] text-black text-[10px] font-bold uppercase tracking-widest rounded-xl hover:bg-white transition-all disabled:opacity-50"
            >
              {isLoading ? 'Processing...' : isSignUp ? 'Create Account' : 'Sign In'}
            </button>
          </form>

          {!isSignUp && (
            <button className="w-full mt-4 text-[10px] text-[#475569] hover:text-[#B2BEB5] transition-colors font-bold uppercase tracking-widest">
              Forgot Password?
            </button>
          )}

          <div className="mt-8 pt-6 border-t border-white/5">
            <p className="text-[9px] text-[#475569] uppercase tracking-widest text-center mb-4">Or continue with</p>
            <div className="grid grid-cols-2 gap-4">
              <button className="flex items-center justify-center gap-2 py-3 bg-white/5 border border-white/10 rounded-xl hover:border-white/30 transition-all">
                <svg className="w-5 h-5" viewBox="0 0 24 24"><path fill="#fff" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/><path fill="#fff" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/><path fill="#fff" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/><path fill="#fff" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/></svg>
                <span className="text-[10px] font-bold text-white uppercase">Google</span>
              </button>
              <button className="flex items-center justify-center gap-2 py-3 bg-white/5 border border-white/10 rounded-xl hover:border-white/30 transition-all">
                <svg className="w-5 h-5" fill="#fff" viewBox="0 0 24 24"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/></svg>
                <span className="text-[10px] font-bold text-white uppercase">GitHub</span>
              </button>
            </div>
          </div>
        </div>

        {/* Guest Access */}
        <button
          onClick={onGuestAccess}
          className="w-full mt-6 py-4 border border-white/10 text-[#475569] text-[10px] font-bold uppercase tracking-widest rounded-xl hover:border-[#B2BEB5] hover:text-[#B2BEB5] transition-all"
        >
          Continue as Guest →
        </button>

        {/* Footer */}
        <p className="text-center mt-8 text-[9px] text-[#334155] uppercase tracking-widest">
          By continuing, you agree to our Terms of Service
        </p>
      </div>
    </div>
  );
};
