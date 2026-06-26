import { NavLink } from 'react-router-dom';

import { cn } from '@/utils/cn';

const mobileNavigationItems = [
  { label: 'Dashboard', to: '/' },
  { label: 'Produtos', to: '/products' },
  { label: 'Lojas', to: '/stores' },
  { label: 'Alertas', to: '/price-alerts' },
  { label: 'Configurações', to: '/settings' },
];

export function Header() {
  return (
    <header className="sticky top-0 z-10 border-b border-slate-200 bg-white/90 backdrop-blur">
      <div className="flex min-h-16 items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        <div>
          <span className="text-sm font-semibold text-slate-900 lg:hidden">PriceWise</span>
          <p className="hidden text-sm font-medium text-slate-900 lg:block">
            Painel administrativo
          </p>
          <p className="hidden text-xs text-slate-500 sm:block">
            Acompanhe preços, alertas e oportunidades em um só lugar.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <span className="hidden rounded-full bg-brand-50 px-3 py-1 text-xs font-semibold text-brand-700 ring-1 ring-brand-100 sm:inline-flex">
            Mock ativo
          </span>
          <div className="flex size-9 items-center justify-center rounded-full bg-slate-900 text-xs font-semibold text-white">
            PW
          </div>
        </div>
      </div>

      <nav className="flex gap-2 overflow-x-auto border-t border-slate-100 px-4 py-2 sm:px-6 lg:hidden">
        {mobileNavigationItems.map((item) => (
          <NavLink
            className={({ isActive }) =>
              cn(
                'shrink-0 rounded-md px-3 py-2 text-sm font-medium text-slate-600',
                isActive && 'bg-brand-50 text-brand-700',
              )
            }
            end={item.to === '/'}
            key={item.to}
            to={item.to}
          >
            {item.label}
          </NavLink>
        ))}
      </nav>
    </header>
  );
}
