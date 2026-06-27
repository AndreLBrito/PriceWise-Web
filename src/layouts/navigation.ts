import {
  BellRing,
  Boxes,
  ChartNoAxesCombined,
  CircleDollarSign,
  History,
  LayoutDashboard,
  ListChecks,
  RadioTower,
  ScanSearch,
  Store,
  Users,
  type LucideIcon,
} from 'lucide-react';

export type NavigationItem = { icon: LucideIcon; label: string; to: string };

export const navigationItems: NavigationItem[] = [
  { icon: LayoutDashboard, label: 'Dashboard', to: '/' },
  { icon: Boxes, label: 'Produtos', to: '/products' },
  { icon: Store, label: 'Lojas', to: '/stores' },
  { icon: History, label: 'Histórico de preços', to: '/price-history' },
  { icon: CircleDollarSign, label: 'Alertas de preço', to: '/price-alerts' },
  { icon: BellRing, label: 'Notificações', to: '/alert-notifications' },
  { icon: RadioTower, label: 'Canais', to: '/notification-channels' },
];

export const adminNavigationItems: NavigationItem[] = [
  { icon: Users, label: 'Usuários', to: '/admin/users' },
  { icon: ListChecks, label: 'Auditoria', to: '/admin/audit-logs' },
  { icon: ScanSearch, label: 'Outbox', to: '/admin/outbox' },
  { icon: ChartNoAxesCombined, label: 'Price Check', to: '/admin/price-check' },
];
