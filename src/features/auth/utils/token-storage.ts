const ACCESS_TOKEN_KEY = 'wedupay.accessToken';
const REFRESH_TOKEN_KEY = 'wedupay.refreshToken';

/** localStorage, per the "JSON for now" decision (see project memory) rather than an httpOnly
 * cookie — simplest path while the auth slice is still being built out. This is a known
 * tradeoff (XSS-readable) to revisit before this app handles real money in production;
 * moving to an httpOnly refresh cookie is the planned upgrade, not a redesign. `typeof window`
 * guards are required because this module is imported by code that can run during Next.js's
 * server render, where `localStorage` doesn't exist. */
export const tokenStorage = {
  getAccessToken(): string | null {
    if (typeof window === 'undefined') return null;
    return window.localStorage.getItem(ACCESS_TOKEN_KEY);
  },

  getRefreshToken(): string | null {
    if (typeof window === 'undefined') return null;
    return window.localStorage.getItem(REFRESH_TOKEN_KEY);
  },

  setTokens(accessToken: string, refreshToken: string): void {
    if (typeof window === 'undefined') return;
    window.localStorage.setItem(ACCESS_TOKEN_KEY, accessToken);
    window.localStorage.setItem(REFRESH_TOKEN_KEY, refreshToken);
  },

  clearTokens(): void {
    if (typeof window === 'undefined') return;
    window.localStorage.removeItem(ACCESS_TOKEN_KEY);
    window.localStorage.removeItem(REFRESH_TOKEN_KEY);
  },
};
