import type { ReactNode } from 'react';

import { Card } from './Card';

type FilterPanelProps = {
  children: ReactNode;
};

export function FilterPanel({ children }: FilterPanelProps) {
  return <Card className="grid gap-4 lg:grid-cols-4">{children}</Card>;
}
