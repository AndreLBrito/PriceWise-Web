import { Settings, ShieldCheck } from 'lucide-react';

import { adminNavigationItems, navigationItems } from './navigation';
import { NavigationLink } from './NavigationLink';

export function Sidebar() {
  return (
    <aside className="fixed inset-y-0 left-0 z-30 hidden w-64 flex-col overflow-y-auto bg-sidebar px-4 py-5 shadow-xl shadow-slate-950/10 lg:flex">
      <div className="flex items-center gap-3 px-2 pb-5">
        <div className="flex size-10 items-center justify-center rounded-xl bg-brand-600 text-white shadow-lg shadow-blue-950/30">
          <ShieldCheck className="size-5" />
        </div>
        <div>
          <p className="text-base font-bold tracking-tight text-white">PriceWise</p>
          <p className="text-xs text-slate-400">Inteligência de preços</p>
        </div>
      </div>

      <div className="h-px bg-white/10" />
      <nav className="mt-5 space-y-1">
        {navigationItems.map((item) => (
          <NavigationLink item={item} key={item.to} />
        ))}
      </nav>

      <div className="mt-7">
        <p className="mb-2 px-3 text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-500">
          Administração
        </p>
        <nav className="space-y-1">
          {adminNavigationItems.map((item) => (
            <NavigationLink item={item} key={item.to} />
          ))}
        </nav>
      </div>

      <div className="mt-auto pt-6">
        <NavigationLink item={{ icon: Settings, label: 'Configurações', to: '/settings' }} />
        <div className="mt-4 rounded-xl border border-white/10 bg-white/[0.06] p-4">
          <div className="flex items-center gap-2 text-xs font-semibold text-white">
            <span className="size-2 rounded-full bg-emerald-400" /> API conectada
          </div>
          <p className="mt-2 text-xs leading-5 text-slate-400">
            Dados sincronizados com a PriceWise API.
          </p>
        </div>
      </div>
    </aside>
  );
}
