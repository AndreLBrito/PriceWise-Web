import { lazy, Suspense, type ReactNode } from 'react';
import { createBrowserRouter } from 'react-router-dom';

import { Loading } from '@/components/ui';
import { AppLayout } from '@/layouts/AppLayout';
import { AuthLayout } from '@/layouts/AuthLayout';

import { AdminRoute } from './AdminRoute';
import { ProtectedRoute } from './ProtectedRoute';
import { PublicRoute } from './PublicRoute';

const LoginPage = lazy(() =>
  import('@/features/auth/pages/LoginPage').then((module) => ({ default: module.LoginPage })),
);
const DashboardPage = lazy(() =>
  import('@/pages/DashboardPage').then((module) => ({ default: module.DashboardPage })),
);
const ProductsPage = lazy(() =>
  import('@/pages/ProductsPage').then((module) => ({ default: module.ProductsPage })),
);
const StoresPage = lazy(() =>
  import('@/pages/StoresPage').then((module) => ({ default: module.StoresPage })),
);
const PriceAlertsPage = lazy(() =>
  import('@/pages/PriceAlertsPage').then((module) => ({ default: module.PriceAlertsPage })),
);
const AlertNotificationsPage = lazy(() =>
  import('@/pages/AlertNotificationsPage').then((module) => ({
    default: module.AlertNotificationsPage,
  })),
);
const NotificationChannelsPage = lazy(() =>
  import('@/pages/NotificationChannelsPage').then((module) => ({
    default: module.NotificationChannelsPage,
  })),
);
const PriceHistoryPage = lazy(() =>
  import('@/pages/PriceHistoryPage').then((module) => ({ default: module.PriceHistoryPage })),
);
const SettingsPage = lazy(() =>
  import('@/pages/SettingsPage').then((module) => ({ default: module.SettingsPage })),
);
const ForbiddenPage = lazy(() =>
  import('@/pages/ForbiddenPage').then((module) => ({ default: module.ForbiddenPage })),
);
const ServerErrorPage = lazy(() =>
  import('@/pages/ServerErrorPage').then((module) => ({ default: module.ServerErrorPage })),
);
const NotFoundPage = lazy(() =>
  import('@/pages/NotFoundPage').then((module) => ({ default: module.NotFoundPage })),
);
const AdminUsersPage = lazy(() =>
  import('@/pages/admin/AdminUsersPage').then((module) => ({ default: module.AdminUsersPage })),
);
const AuditLogsPage = lazy(() =>
  import('@/pages/admin/AuditLogsPage').then((module) => ({ default: module.AuditLogsPage })),
);
const OutboxPage = lazy(() =>
  import('@/pages/admin/OutboxPage').then((module) => ({ default: module.OutboxPage })),
);
const PriceCheckPage = lazy(() =>
  import('@/pages/admin/PriceCheckPage').then((module) => ({ default: module.PriceCheckPage })),
);

function withPageLoading(page: ReactNode) {
  return <Suspense fallback={<Loading label="Carregando página..." />}>{page}</Suspense>;
}

export const router = createBrowserRouter([
  {
    element: <PublicRoute />,
    children: [
      {
        element: <AuthLayout />,
        children: [
          {
            path: '/login',
            element: withPageLoading(<LoginPage />),
          },
        ],
      },
    ],
  },
  {
    element: <ProtectedRoute />,
    children: [
      {
        element: <AppLayout />,
        children: [
          {
            path: '/',
            element: withPageLoading(<DashboardPage />),
          },
          {
            path: '/products',
            element: withPageLoading(<ProductsPage />),
          },
          {
            path: '/stores',
            element: withPageLoading(<StoresPage />),
          },
          {
            path: '/price-alerts',
            element: withPageLoading(<PriceAlertsPage />),
          },
          {
            path: '/alert-notifications',
            element: withPageLoading(<AlertNotificationsPage />),
          },
          {
            path: '/notification-channels',
            element: withPageLoading(<NotificationChannelsPage />),
          },
          {
            path: '/price-history',
            element: withPageLoading(<PriceHistoryPage />),
          },
          {
            path: '/settings',
            element: withPageLoading(<SettingsPage />),
          },
          {
            path: '/403',
            element: withPageLoading(<ForbiddenPage />),
          },
          {
            path: '/500',
            element: withPageLoading(<ServerErrorPage />),
          },
          {
            element: <AdminRoute />,
            children: [
              {
                path: '/admin/users',
                element: withPageLoading(<AdminUsersPage />),
              },
              {
                path: '/admin/audit-logs',
                element: withPageLoading(<AuditLogsPage />),
              },
              {
                path: '/admin/outbox',
                element: withPageLoading(<OutboxPage />),
              },
              {
                path: '/admin/price-check',
                element: withPageLoading(<PriceCheckPage />),
              },
            ],
          },
        ],
      },
    ],
  },
  {
    path: '*',
    element: withPageLoading(<NotFoundPage />),
  },
]);
