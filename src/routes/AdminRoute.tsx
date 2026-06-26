import { Navigate, Outlet } from 'react-router-dom';

import { Loading } from '@/components/ui';
import { useAuth } from '@/features/auth/hooks/useAuth';

export function AdminRoute() {
  const { isInitializing, user } = useAuth();

  if (isInitializing) {
    return <Loading label="Validando permissões..." />;
  }

  if (user?.role !== 'Admin') {
    return <Navigate replace to="/403" />;
  }

  return <Outlet />;
}
