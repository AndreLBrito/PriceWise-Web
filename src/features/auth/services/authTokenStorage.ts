import type { AuthSession } from '../types/auth';

const sessionKey = 'pricewise.authSession';

export const authTokenStorage = {
  getSession(): AuthSession | null {
    const storedSession = window.localStorage.getItem(sessionKey);

    if (!storedSession) {
      return null;
    }

    try {
      return JSON.parse(storedSession) as AuthSession;
    } catch {
      this.clearSession();
      return null;
    }
  },
  setSession(session: AuthSession) {
    window.localStorage.setItem(sessionKey, JSON.stringify(session));
  },
  clearSession() {
    window.localStorage.removeItem(sessionKey);
  },
  getAccessToken() {
    return this.getSession()?.accessToken ?? null;
  },
  getRefreshToken() {
    return this.getSession()?.refreshToken ?? null;
  },
};
