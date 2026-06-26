import { createBrowserRouter } from 'react-router-dom';

import { LoginPage } from '@/features/auth/pages/LoginPage';
import { AppLayout } from '@/layouts/AppLayout';
import { AuthLayout } from '@/layouts/AuthLayout';
import { AlertNotificationsPage } from '@/pages/AlertNotificationsPage';
import { DashboardPage } from '@/pages/DashboardPage';
import { NotificationChannelsPage } from '@/pages/NotificationChannelsPage';
import { NotFoundPage } from '@/pages/NotFoundPage';
import { PriceAlertsPage } from '@/pages/PriceAlertsPage';
import { PriceHistoryPage } from '@/pages/PriceHistoryPage';
import { ProductsPage } from '@/pages/ProductsPage';
import { SettingsPage } from '@/pages/SettingsPage';
import { StoresPage } from '@/pages/StoresPage';

import { ProtectedRoute } from './ProtectedRoute';
import { PublicRoute } from './PublicRoute';

export const router = createBrowserRouter([
  {
    element: <PublicRoute />,
    children: [
      {
        element: <AuthLayout />,
        children: [
          {
            path: '/login',
            element: <LoginPage />,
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
            element: <DashboardPage />,
          },
          {
            path: '/products',
            element: <ProductsPage />,
          },
          {
            path: '/stores',
            element: <StoresPage />,
          },
          {
            path: '/price-alerts',
            element: <PriceAlertsPage />,
          },
          {
            path: '/alert-notifications',
            element: <AlertNotificationsPage />,
          },
          {
            path: '/notification-channels',
            element: <NotificationChannelsPage />,
          },
          {
            path: '/price-history',
            element: <PriceHistoryPage />,
          },
          {
            path: '/settings',
            element: <SettingsPage />,
          },
        ],
      },
    ],
  },
  {
    path: '*',
    element: <NotFoundPage />,
  },
]);
