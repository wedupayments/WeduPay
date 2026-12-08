'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Mail, Lock, ChevronRight, Loader2, AlertCircle, ArrowLeft } from 'lucide-react';
import { useAuthStore } from '@/features/auth';

export default function AuthForm() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const router = useRouter();
  const login = useAuthStore((state) => state.login);
  const status = useAuthStore((state) => state.status);
  const error = useAuthStore((state) => state.error);
  const clearError = useAuthStore((state) => state.clearError);

  const isAuthenticating = status === 'loading';

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await login({ email, password });
      // Read fresh state rather than a hook value here — this runs after the await,
      // outside render, so getState() is the correct way to get the just-set role.
      const destination = useAuthStore.getState().role === 'MERCHANT' ? '/merchant' : '/dashboard';
      router.push(destination);
    } catch {
      // login() already put a user-friendly message in the store's `error` field —
      // nothing else to do here, the form below re-renders to show it.
    }
  };

  return (
    <div className="pt-28 md:pt-36 max-w-md mx-auto px-6 py-12 relative grow flex items-center justify-center">
      <div className="w-full border-2 border-black bg-white p-6 md:p-8 relative transition-all duration-300">
        <div className="absolute -top-3.5 -right-2 px-3 py-1 bg-black text-white font-mono text-[10px] uppercase tracking-wider font-bold">
          Secure Authorization
        </div>

        <button
          onClick={() => router.push('/')}
          className="text-gray-400 hover:text-black font-mono text-[10px] uppercase tracking-widest font-bold mb-6 flex items-center gap-1.5 transition-colors focus:outline-none"
        >
          <ArrowLeft size={12} />
          Cancel
        </button>

        <div className="text-center mb-8">
          <span className="font-display text-2xl font-black text-black uppercase tracking-tighter">
            WeduPay Access
          </span>
          <p className="text-gray-500 font-sans text-xs mt-1">BYU-Pathway Tuition Clearance Portal</p>
        </div>

        <form onSubmit={handleLogin} className="space-y-6">
          <div className="flex flex-col gap-1.5">
            <label htmlFor="email" className="font-mono text-[10px] uppercase tracking-widest text-black font-bold">
              Email
            </label>
            <div className="flex items-center border border-brand-border p-3.5 bg-white focus-within:border-black">
              <Mail size={16} className="text-gray-400 mr-2" />
              <input
                id="email"
                type="email"
                required
                autoComplete="email"
                aria-describedby={error ? 'auth-error' : undefined}
                className="w-full bg-transparent border-none p-0 text-sm font-sans focus:outline-none focus:ring-0"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (error) clearError();
                }}
              />
            </div>
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="password" className="font-mono text-[10px] uppercase tracking-widest text-black font-bold">
              Password
            </label>
            <div className="flex items-center border border-brand-border p-3.5 bg-white focus-within:border-black">
              <Lock size={16} className="text-gray-400 mr-2" />
              <input
                id="password"
                type="password"
                required
                minLength={8}
                autoComplete="current-password"
                aria-describedby={error ? 'auth-error' : undefined}
                className="w-full bg-transparent border-none p-0 text-sm font-mono tracking-widest focus:outline-none focus:ring-0"
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  if (error) clearError();
                }}
              />
            </div>
          </div>

          {error && (
            <div
              id="auth-error"
              role="alert"
              className="flex items-start gap-2 border border-red-300 bg-red-50 p-3 text-red-700"
            >
              <AlertCircle size={14} className="shrink-0 mt-0.5" aria-hidden="true" />
              <p className="text-[11px] leading-normal">{error}</p>
            </div>
          )}

          <div className="pt-2">
            {isAuthenticating ? (
              <div className="w-full bg-black text-white p-4 flex items-center justify-center gap-2 font-mono text-[10px] border-sharp-thick">
                <Loader2 size={18} className="text-brand-gold animate-spin" />
                <span className="text-brand-gold uppercase tracking-widest font-black">
                  Verifying Identity...
                </span>
              </div>
            ) : (
              <button
                type="submit"
                className="w-full bg-black text-white py-3.5 font-mono text-xs uppercase tracking-widest font-black hover:bg-brand-gold hover:text-black transition-all active:scale-95 flex items-center justify-center gap-2"
              >
                Authorize Entry
                <ChevronRight size={14} />
              </button>
            )}
          </div>
        </form>
      </div>
    </div>
  );
}
