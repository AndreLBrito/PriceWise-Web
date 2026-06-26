import { NavLink } from 'react-router-dom';

import { cn } from '@/utils/cn';

const navigationItems = [
  { icon: 'D', label: 'Dashboard', to: '/' },
  { icon: 'P', label: 'Produtos', to: '/products' },
  { icon: 'L', label: 'Lojas', to: '/stores' },
  { icon: 'H', label: 'Histórico', to: '/price-history' },
  { icon: 'A', label: 'Alertas', to: '/price-alerts' },
  { icon: 'N', label: 'Notificações', to: '/alert-notifications' },
  { icon: 'C', label: 'Canais', to: '/notification-channels' },
  { icon: 'S', label: 'Configurações', to: '/settings' },
];

const adminNavigationItems = [
  { icon: 'U', label: 'Usuários', to: '/admin/users' },
  { icon: 'R', label: 'Auditoria', to: '/admin/audit-logs' },
  { icon: 'O', label: 'Outbox', to: '/admin/outbox' },
  { icon: 'E', label: 'Price Check', to: '/admin/price-check' },
];

export function Sidebar() {
  return (
    <aside className="fixed inset-y-0 left-0 hidden w-64 overflow-y-auto border-r border-slate-200 bg-white/95 px-4 py-6 shadow-sm lg:block">
      <div className="flex items-center gap-3 px-2">
        <div className="flex size-10 items-center justify-center rounded-lg bg-slate-950 text-sm font-bold text-white">
          PW
        </div>
        <div>
          <p className="text-sm font-semibold text-slate-950">PriceWise</p>
          <p className="text-xs text-slate-500">Monitor de preços</p>
        </div>
      </div>

      <nav className="mt-8 space-y-1">
        {navigationItems.map((item) => (
          <NavLink
            className={({ isActive }) =>
              cn(
                'flex items-center gap-3 rounded-md px-3 py-2.5 text-sm font-medium text-slate-700 transition hover:bg-slate-100 hover:text-slate-950',
                isActive && 'bg-brand-50 text-brand-700 ring-1 ring-inset ring-brand-100',
              )
            }
            end={item.to === '/'}
            key={item.to}
            to={item.to}
          >
            <span className="flex size-7 items-center justify-center rounded-md bg-white text-xs font-bold ring-1 ring-inset ring-slate-200">
              {item.icon}
            </span>
            {item.label}
          </NavLink>
        ))}
      </nav>

      <div className="mt-8">
        <p className="px-3 text-xs font-semibold uppercase tracking-wide text-slate-400">
          Administração
        </p>
        <nav className="mt-2 space-y-1">
          {adminNavigationItems.map((item) => (
            <NavLink
              className={({ isActive }) =>
                cn(
                  'flex items-center gap-3 rounded-md px-3 py-2.5 text-sm font-medium text-slate-700 transition hover:bg-slate-100 hover:text-slate-950',
                  isActive && 'bg-brand-50 text-brand-700 ring-1 ring-inset ring-brand-100',
                )
              }
              key={item.to}
              to={item.to}
            >
              <span className="flex size-7 items-center justify-center rounded-md bg-white text-xs font-bold ring-1 ring-inset ring-slate-200">
                {item.icon}
              </span>
              {item.label}
            </NavLink>
          ))}
        </nav>
      </div>

      <div className="mt-8 rounded-lg border border-slate-200 bg-slate-50 p-4">
        <p className="text-sm font-semibold text-slate-900">PriceWise API</p>
        <p className="mt-1 text-xs leading-5 text-slate-600">
          Sessão autenticada e indicadores carregados da API.
        </p>
      </div>
    </aside>
  );
}
