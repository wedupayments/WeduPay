/** The backend's Role enum (server/prisma/schema.prisma) — uppercase, distinct from this
 * app's own UserRole ('student' | 'merchant' | 'none') used by the UI/session store. Kept
 * separate rather than unified, since the two serve different layers: this one is the literal
 * wire contract with the API, the other is UI-facing state. */
export type ApiRole = 'STUDENT' | 'MERCHANT';

interface BaseCredentials {
  email: string;
  password: string;
}

export interface RegisterStudentPayload extends BaseCredentials {
  role: 'STUDENT';
  studentId: string;
  name: string;
  program: string;
  node: string;
}

export interface RegisterMerchantPayload extends BaseCredentials {
  role: 'MERCHANT';
  merchantId: string;
  name: string;
  node: string;
}

export type RegisterPayload = RegisterStudentPayload | RegisterMerchantPayload;

export type LoginPayload = BaseCredentials;

export interface StudentProfileResponse {
  id: string;
  userId: string;
  studentId: string;
  name: string;
  program: string;
  status: string;
  balanceDue: string;
  node: string;
  avatarUrl: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface MerchantProfileResponse {
  id: string;
  userId: string;
  merchantId: string;
  name: string;
  node: string;
  createdAt: string;
  updatedAt: string;
}

export interface RegisterResponse {
  id: string;
  email: string;
  role: ApiRole;
  createdAt: string;
  updatedAt: string;
  studentProfile: StudentProfileResponse | null;
  merchantProfile: MerchantProfileResponse | null;
}

export interface AuthTokens {
  accessToken: string;
  refreshToken: string;
}
