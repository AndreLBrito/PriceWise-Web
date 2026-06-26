import { createContext } from 'react';

import type { AuthenticatedUser, LoginResponse } from '../types/auth';

export type AuthContextValue = {
  isAuthenticated: boolean;
  isInitializing: boolean;
  login: (response: LoginResponse) => void;
  logout: () => void;
  user: AuthenticatedUser | null;
};

export const AuthContext = createContext<AuthContextValue | null>(null);
