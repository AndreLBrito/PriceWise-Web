import { useMutation } from '@tanstack/react-query';

import { authService } from '../services/authService';
import type { LoginRequest } from '../types/auth';
import { useAuth } from './useAuth';

export function useLogin() {
  const { login } = useAuth();

  return useMutation({
    mutationFn: (credentials: LoginRequest) => authService.login(credentials),
    onSuccess: (response) => {
      login(response);
    },
  });
}
