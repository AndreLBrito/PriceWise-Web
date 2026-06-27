import type { ReactNode } from 'react';

import { Card } from './Card';

type FilterPanelProps = {
  children: ReactNode;
};

export function FilterPanel({ children }: FilterPanelProps) {
  return <Card className="grid gap-5 border-slate-200/80 bg-white lg:grid-cols-4">{children}</Card>;
}
