import { Card, PageHeader, StatCard } from '@/components/ui';

import { dashboardStats, latestPrices, recentAlerts } from './dashboardMockData';

export function DashboardPage() {
  return (
    <div className="space-y-8">
      <PageHeader
        description="Resumo mockado dos produtos monitorados, variações encontradas e alertas enviados."
        title="Dashboard"
      />

      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {dashboardStats.map((stat) => (
          <StatCard
            key={stat.label}
            label={stat.label}
            tone={stat.tone}
            trend={stat.trend}
            value={stat.value}
          />
        ))}
      </section>

      <section className="grid gap-6 xl:grid-cols-[1.4fr_1fr]">
        <Card className="p-0">
          <div className="border-b border-slate-200 px-6 py-5">
            <h2 className="text-base font-semibold text-slate-950">Últimos preços</h2>
            <p className="mt-1 text-sm text-slate-600">Produtos com atualização recente no mock.</p>
          </div>
          <div className="divide-y divide-slate-100">
            {latestPrices.map((item) => (
              <div
                className="grid gap-3 px-6 py-4 sm:grid-cols-[1fr_auto] sm:items-center"
                key={`${item.product}-${item.store}`}
              >
                <div>
                  <p className="font-medium text-slate-950">{item.product}</p>
                  <p className="mt-1 text-sm text-slate-500">{item.store}</p>
                </div>
                <div className="text-left sm:text-right">
                  <p className="font-semibold text-slate-950">{item.price}</p>
                  <p className="mt-1 text-xs font-medium text-brand-700">{item.change}</p>
                </div>
              </div>
            ))}
          </div>
        </Card>

        <Card className="p-0">
          <div className="border-b border-slate-200 px-6 py-5">
            <h2 className="text-base font-semibold text-slate-950">Alertas recentes</h2>
            <p className="mt-1 text-sm text-slate-600">
              Notificações simuladas para validação visual.
            </p>
          </div>
          <div className="space-y-4 p-6">
            {recentAlerts.map((alert) => (
              <div className="rounded-lg border border-slate-200 bg-slate-50 p-4" key={alert.title}>
                <div className="flex items-start justify-between gap-3">
                  <p className="font-medium text-slate-950">{alert.title}</p>
                  <span className="shrink-0 text-xs font-medium text-slate-500">{alert.time}</span>
                </div>
                <p className="mt-2 text-sm leading-6 text-slate-600">{alert.description}</p>
              </div>
            ))}
          </div>
        </Card>
      </section>
    </div>
  );
}
