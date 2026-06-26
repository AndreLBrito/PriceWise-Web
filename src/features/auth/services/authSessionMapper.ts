import type { AuthSession, AuthenticatedUser, LoginResponse } from '../types/auth';

export function mapAuthResponseToSession(response: LoginResponse): AuthSession {
  return {
    accessToken: response.accessToken,
    refreshToken: response.refreshToken,
    accessTokenExpiresAtUtc: response.accessTokenExpiresAtUtc,
  };
}

export function mapAuthResponseToUser(response: LoginResponse): AuthenticatedUser {
  return {
    id: response.userId,
    name: response.name,
    email: response.email,
    role: response.role,
  };
}
