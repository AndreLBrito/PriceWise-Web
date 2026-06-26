import { NavLink } from 'react-router-dom';

import { cn } from '@/utils/cn';

const navigationItems = [
  { label: 'Dashboard', to: '/' },
  { label: 'Produtos', to: '/products' },
  { label: 'Lojas', to: '/stores' },
  { label: 'Alertas de preço', to: '/price-alerts' },
  { label: 'Configurações', to: '/settings' },
];

export function Sidebar() {
  return (
    <aside className="fixed inset-y-0 left-0 hidden w-64 border-r border-slate-200 bg-white px-4 py-6 lg:block">
      <div className="px-2 text-lg font-bold text-slate-950">PriceWise</div>
      <nav className="mt-8 space-y-1">
        {navigationItems.map((item) => (
          <NavLink
            className={({ isActive }) =>
              cn(
                'block rounded-md px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100 hover:text-slate-950',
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
    </aside>
  );
}
