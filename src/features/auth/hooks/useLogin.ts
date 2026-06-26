import { useMutation } from '@tanstack/react-query';

import { authService } from '../services/authService';
import { authTokenStorage } from '../services/authTokenStorage';
import type { LoginCredentials } from '../types/auth';

export function useLogin() {
  return useMutation({
    mutationFn: (credentials: LoginCredentials) => authService.login(credentials),
    onSuccess: (response) => {
      authTokenStorage.setToken(response.accessToken);
    },
  });
}
