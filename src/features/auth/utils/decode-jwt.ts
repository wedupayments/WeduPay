interface AccessTokenPayload {
  sub: string;
  role: 'STUDENT' | 'MERCHANT';
  iat: number;
  exp: number;
}

/** Reads the payload out of a JWT without verifying its signature — fine for pulling
 * display-only claims (userId, role) out of our own freshly-issued access token on the
 * client, but this must never be trusted for an authorization decision: the backend is
 * the only party that verifies the signature, on every request. */
export function decodeAccessToken(token: string): AccessTokenPayload | null {
  try {
    const payload = token.split('.')[1];
    return JSON.parse(atob(payload.replace(/-/g, '+').replace(/_/g, '/')));
  } catch {
    return null;
  }
}
