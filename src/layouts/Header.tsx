import { ChevronRight, LogOut, Menu, ShieldCheck, X } from 'lucide-react';
import { useState } from 'react';
import { useLocation } from 'react-router-dom';

import { Button } from '@/components/ui';
import { useAuth } from '@/features/auth/hooks/useAuth';

import { adminNavigationItems, navigationItems } from './navigation';
import { NavigationLink } from './NavigationLink';

const pageNames: Record<string, string> = {
  '/': 'Dashboard',
  '/products': 'Produtos',
  '/stores': 'Lojas',
  '/price-history': 'Histórico de preços',
  '/price-alerts': 'Alertas de preço',
  '/alert-notifications': 'Notificações',
  '/notification-channels': 'Canais',
  '/settings': 'Configurações',
  '/admin/users': 'Usuários',
  '/admin/audit-logs': 'Auditoria',
  '/admin/outbox': 'Outbox',
  '/admin/price-check': 'Price Check',
};

export function Header() {
  const { logout, user } = useAuth();
  const { pathname } = useLocation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const pageTitle = pageNames[pathname] ?? 'PriceWise';

  return (
    <>
      <header className="sticky top-0 z-20 border-b border-slate-200/80 bg-white/95 backdrop-blur-xl">
        <div className="flex min-h-[68px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <button
              aria-label="Abrir menu"
              className="rounded-lg p-2 text-slate-600 hover:bg-slate-100 lg:hidden"
              onClick={() => setIsMenuOpen(true)}
              type="button"
            >
              <Menu className="size-5" />
            </button>
            <div className="hidden items-center gap-2 text-sm sm:flex">
              <span className="text-slate-500">Workspace</span>
              <ChevronRight className="size-4 text-slate-300" />
              <span className="font-semibold text-slate-900">{pageTitle}</span>
            </div>
            <span className="font-semibold text-slate-950 sm:hidden">{pageTitle}</span>
          </div>
          <div className="flex items-center gap-3">
            {user ? (
              <div className="hidden text-right sm:block">
                <p className="text-sm font-semibold text-slate-900">{user.name}</p>
                <p className="text-xs text-slate-500">{user.email}</p>
              </div>
            ) : null}
            <div className="flex size-9 items-center justify-center rounded-full bg-brand-100 text-xs font-bold text-brand-700 ring-4 ring-brand-50">
              {user?.name?.slice(0, 2).toUpperCase() ?? 'PW'}
            </div>
            <Button aria-label="Sair" className="px-3" onClick={logout} variant="ghost">
              <LogOut className="size-4" />
              <span className="hidden xl:inline">Sair</span>
            </Button>
          </div>
        </div>
      </header>

      {isMenuOpen ? (
        <div className="fixed inset-0 z-50 lg:hidden">
          <button
            aria-label="Fechar menu"
            className="absolute inset-0 bg-slate-950/60 backdrop-blur-sm"
            onClick={() => setIsMenuOpen(false)}
            type="button"
          />
          <aside className="relative flex h-full w-[min(320px,86vw)] flex-col overflow-y-auto bg-sidebar p-4 shadow-2xl">
            <div className="mb-5 flex items-center justify-between px-2">
              <div className="flex items-center gap-3">
                <span className="flex size-9 items-center justify-center rounded-lg bg-brand-600 text-white">
                  <ShieldCheck className="size-5" />
                </span>
                <span className="font-bold text-white">PriceWise</span>
              </div>
              <button
                aria-label="Fechar menu"
                className="rounded-lg p-2 text-slate-400 hover:bg-white/10 hover:text-white"
                onClick={() => setIsMenuOpen(false)}
                type="button"
              >
                <X className="size-5" />
              </button>
            </div>
            <nav className="space-y-1" onClick={() => setIsMenuOpen(false)}>
              {[...navigationItems, ...adminNavigationItems].map((item) => (
                <NavigationLink item={item} key={item.to} />
              ))}
            </nav>
          </aside>
        </div>
      ) : null}
    </>
  );
}
