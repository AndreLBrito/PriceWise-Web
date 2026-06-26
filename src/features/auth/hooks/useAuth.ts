import { authTokenStorage } from '../services/authTokenStorage';

export function useAuth() {
  const token = authTokenStorage.getToken();

  return {
    isAuthenticated: Boolean(token),
    token,
  };
}
