'use client';

import { useEffect, useRef, useState } from 'react';
import { Loader2 } from 'lucide-react';
import { useAuthStore } from '../store/useAuthStore';

/**
 * Runs restoreSession() exactly once per page load, before any route (protected
 * or not) renders — so a hard refresh on a protected page doesn't race the async
 * token refresh and bounce a valid session back to /auth. useRequireRole's "check
 * once on mount" logic only works correctly because this guarantees status is
 * never still 'idle' by the time a page's guard runs.
 */
export function AuthProvider({ children }: { children: React.ReactNode }) {
  const hasRun = useRef(false);
  const [isRestoring, setIsRestoring] = useState(true);
  const restoreSession = useAuthStore((state) => state.restoreSession);

  useEffect(() => {
    // Guards against React's dev-only StrictMode double-invoke of effects,
    // which would otherwise fire two concurrent /auth/refresh calls on mount.
    if (hasRun.current) return;
    hasRun.current = true;

    restoreSession().finally(() => setIsRestoring(false));
  }, [restoreSession]);

  if (isRestoring) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white">
        <Loader2 className="animate-spin text-gray-400" size={24} />
      </div>
    );
  }

  return <>{children}</>;
}