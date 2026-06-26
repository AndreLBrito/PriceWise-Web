export function Header() {
  return (
    <header className="sticky top-0 z-10 border-b border-slate-200 bg-white/90 backdrop-blur">
      <div className="flex h-16 items-center justify-between px-4 sm:px-6 lg:px-8">
        <span className="text-sm font-semibold text-slate-900 lg:hidden">PriceWise</span>
        <span className="hidden text-sm text-slate-600 lg:inline">Painel administrativo</span>
        <span className="text-sm font-medium text-slate-700">Usuário</span>
      </div>
    </header>
  );
}
