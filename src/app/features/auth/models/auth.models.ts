export interface LoginRequest {
  email: string;
  password: string;
}

export interface AuthUser {
  id: number;
  email: string;
  userName: string;
  timeZoneId: string;
}

export interface AuthResponse {
  token: string;
  expiresAt: string;
  user: AuthUser;
}
