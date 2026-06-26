import { useQueryClient } from '@tanstack/react-query';
import { useCallback, useEffect, useMemo, useState, type ReactNode } from 'react';

import { Loading } from '@/components/ui';

import { authService } from '../services/authService';
import { mapAuthResponseToSession, mapAuthResponseToUser } from '../services/authSessionMapper';
import { authSessionEvents } from '../services/authSessionEvents';
import { authTokenStorage } from '../services/authTokenStorage';
import type { AuthenticatedUser, LoginResponse } from '../types/auth';
import { AuthContext } from './AuthContextBase';

type AuthProviderProps = {
  children: ReactNode;
};

export function AuthProvider({ children }: AuthProviderProps) {
  const queryClient = useQueryClient();
  const [user, setUser] = useState<AuthenticatedUser | null>(null);
  const [isInitializing, setIsInitializing] = useState(Boolean(authTokenStorage.getAccessToken()));

  const clearAuthState = useCallback(() => {
    authTokenStorage.clearSession();
    setUser(null);
    queryClient.clear();
  }, [queryClient]);

  const login = useCallback(
    (response: LoginResponse) => {
      authTokenStorage.setSession(mapAuthResponseToSession(response));
      setUser(mapAuthResponseToUser(response));
      queryClient.invalidateQueries();
    },
    [queryClient],
  );

  const logout = useCallback(() => {
    const refreshToken = authTokenStorage.getRefreshToken();
    clearAuthState();

    if (refreshToken) {
      authService.logout({ refreshToken }).catch(() => undefined);
    }
  }, [clearAuthState]);

  useEffect(() => {
    const unsubscribe = authSessionEvents.subscribeToSessionExpired(clearAuthState);

    return unsubscribe;
  }, [clearAuthState]);

  useEffect(() => {
    if (!authTokenStorage.getAccessToken()) {
      setIsInitializing(false);
      return;
    }

    let isMounted = true;

    authService
      .getMe()
      .then((currentUser) => {
        if (isMounted) {
          setUser(currentUser);
        }
      })
      .catch(() => {
        if (isMounted) {
          clearAuthState();
        }
      })
      .finally(() => {
        if (isMounted) {
          setIsInitializing(false);
        }
      });

    return () => {
      isMounted = false;
    };
  }, [clearAuthState]);

  const value = useMemo(
    () => ({
      isAuthenticated: Boolean(user),
      isInitializing,
      login,
      logout,
      user,
    }),
    [isInitializing, login, logout, user],
  );

  if (isInitializing) {
    return <Loading label="Validando sessão..." />;
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
