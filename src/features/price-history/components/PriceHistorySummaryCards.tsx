import { StatCard } from '@/components/ui';
import { formatCurrency } from '@/utils/formatCurrency';

import { usePriceHistorySummary } from '../hooks/usePriceHistorySummary';

type PriceHistorySummaryCardsProps = {
  productId: string | null;
};

function formatPrice(value?: number, currency = 'BRL') {
  return value === undefined ? 'Sem dados' : formatCurrency(value, currency);
}

export function PriceHistorySummaryCards({ productId }: PriceHistorySummaryCardsProps) {
  const { averageQuery, latestQuery, lowestQuery } = usePriceHistorySummary(productId);

  return (
    <section className="grid gap-4 md:grid-cols-3">
      <StatCard
        label="Último preço"
        tone="blue"
        trend={latestQuery.data?.currency ?? 'atual'}
        value={formatPrice(latestQuery.data?.price, latestQuery.data?.currency)}
      />
      <StatCard
        label="Menor preço"
        tone="emerald"
        trend={lowestQuery.data?.currency ?? 'histórico'}
        value={formatPrice(lowestQuery.data?.price, lowestQuery.data?.currency)}
      />
      <StatCard
        label="Preço médio"
        tone="amber"
        trend={averageQuery.data ? `${averageQuery.data.entriesCount} registros` : 'média'}
        value={formatPrice(averageQuery.data?.averagePrice)}
      />
    </section>
  );
}
