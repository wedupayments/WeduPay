'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuthStore } from '@/features/auth';

/**
 * Real auth guard: redirects to /auth when there's no authenticated session.
 * Replaced the Phase 1 mock-store stand-in now that real login exists.
 */
export function useRequireRole() {
  const router = useRouter();
  const role = useAuthStore((state) => state.role);

  useEffect(() => {
    // Same "check once on mount" reasoning as before: a status transitioning
    // away from 'authenticated' while this page is mounted always originates
    // from an explicit logout, which already owns its own navigation.
    if (useAuthStore.getState().status !== 'authenticated') {
      router.replace('/auth');
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return role;
}
