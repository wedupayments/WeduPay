import { apiFetch } from '@/lib/api-client';
import { AuthTokens, LoginPayload, RegisterPayload, RegisterResponse } from '../types/auth.types';

export function register(payload: RegisterPayload): Promise<RegisterResponse> {
  return apiFetch<RegisterResponse>('/auth/register', { method: 'POST', body: payload });
}

export function login(payload: LoginPayload): Promise<AuthTokens> {
  return apiFetch<AuthTokens>('/auth/login', { method: 'POST', body: payload });
}

export function refresh(refreshToken: string): Promise<AuthTokens> {
  return apiFetch<AuthTokens>('/auth/refresh', { method: 'POST', body: { refreshToken } });
}

// Fire-and-forget by design: the backend no-ops on an already-invalid token (see
// AuthService.logout), so the caller only needs to clear local session state either way —
// there's nothing meaningful to do with this response.
export function logout(refreshToken: string): Promise<void> {
  return apiFetch<void>('/auth/logout', { method: 'POST', body: { refreshToken } });
}
