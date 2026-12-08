import { create } from 'zustand';
import { ApiError } from '@/lib/api-client';
import * as authApi from '../api/auth.api';
import { ApiRole, LoginPayload, RegisterPayload, RegisterResponse } from '../types/auth.types';
import { tokenStorage } from '../utils/token-storage';
import { decodeAccessToken } from '../utils/decode-jwt';

type AuthStatus = 'idle' | 'loading' | 'authenticated' | 'unauthenticated' | 'error';

interface AuthState {
  accessToken: string | null;
  userId: string | null;
  role: ApiRole | null;
  status: AuthStatus;
  error: string | null;

  register: (payload: RegisterPayload) => Promise<RegisterResponse>;
  login: (payload: LoginPayload) => Promise<void>;
  logout: () => Promise<void>;
  /** Call once on app load: exchanges a stored refresh token for a fresh access token,
   * so a page reload doesn't force the user to log in again every 15 minutes. */
  restoreSession: () => Promise<void>;
  clearError: () => void;
}

function errorMessage(err: unknown): string {
  // Never surface a raw/unknown error to the UI — map it to something a user can act on.
  return err instanceof ApiError ? err.message : 'Something went wrong. Please try again.';
}

export const useAuthStore = create<AuthState>((set) => ({
  accessToken: null,
  userId: null,
  role: null,
  status: 'idle',
  error: null,

  register: async (payload) => {
    set({ status: 'loading', error: null });
    try {
      const result = await authApi.register(payload);
      // Registering doesn't log the user in — the backend issues no tokens here — so
      // status goes back to unauthenticated and the caller still has to log in next.
      set({ status: 'unauthenticated' });
      return result;
    } catch (err) {
      set({ status: 'error', error: errorMessage(err) });
      throw err;
    }
  },

  login: async (payload) => {
    set({ status: 'loading', error: null });
    try {
      const tokens = await authApi.login(payload);
      tokenStorage.setTokens(tokens.accessToken, tokens.refreshToken);
      const claims = decodeAccessToken(tokens.accessToken);
      set({
        accessToken: tokens.accessToken,
        userId: claims?.sub ?? null,
        role: claims?.role ?? null,
        status: 'authenticated',
      });
    } catch (err) {
      set({ status: 'error', error: errorMessage(err) });
      throw err;
    }
  },

  logout: async () => {
    const refreshToken = tokenStorage.getRefreshToken();
    if (refreshToken) {
      // Best-effort: logout must clear local session state regardless of whether the
      // network call succeeds (e.g. the token was already expired, or we're offline).
      await authApi.logout(refreshToken).catch(() => {});
    }
    tokenStorage.clearTokens();
    set({ accessToken: null, userId: null, role: null, status: 'unauthenticated', error: null });
  },

  restoreSession: async () => {
    const refreshToken = tokenStorage.getRefreshToken();
    if (!refreshToken) {
      set({ status: 'unauthenticated' });
      return;
    }
    set({ status: 'loading' });
    try {
      const tokens = await authApi.refresh(refreshToken);
      tokenStorage.setTokens(tokens.accessToken, tokens.refreshToken);
      const claims = decodeAccessToken(tokens.accessToken);
      set({
        accessToken: tokens.accessToken,
        userId: claims?.sub ?? null,
        role: claims?.role ?? null,
        status: 'authenticated',
      });
    } catch {
      // A rejected/expired refresh token means the session is just over — this isn't
      // a user-facing error, it's the same as never having logged in.
      tokenStorage.clearTokens();
      set({ accessToken: null, userId: null, role: null, status: 'unauthenticated' });
    }
  },

  clearError: () => set({ error: null }),
}));
