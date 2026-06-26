import { Navigate, Outlet } from 'react-router-dom';

import { Loading } from '@/components/ui';
import { useAuth } from '@/features/auth/hooks/useAuth';

export function PublicRoute() {
  const { isAuthenticated, isInitializing } = useAuth();

  if (isInitializing) {
    return <Loading label="Validando sessão..." />;
  }

  if (isAuthenticated) {
    return <Navigate replace to="/" />;
  }

  return <Outlet />;
}
