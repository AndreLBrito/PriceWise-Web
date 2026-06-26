import { Badge } from './Badge';

type StatusChipProps = {
  isActive?: boolean;
  label?: string;
  status?: string;
};

export function StatusChip({ isActive, label, status }: StatusChipProps) {
  if (typeof isActive === 'boolean') {
    return (
      <Badge tone={isActive ? 'emerald' : 'slate'}>
        {label ?? (isActive ? 'Ativo' : 'Inativo')}
      </Badge>
    );
  }

  const normalizedStatus = status?.toLowerCase();
  const tone = normalizedStatus?.includes('fail')
    ? 'red'
    : normalizedStatus?.includes('process')
      ? 'blue'
      : normalizedStatus?.includes('pending')
        ? 'amber'
        : 'slate';

  return <Badge tone={tone}>{label ?? status ?? '-'}</Badge>;
}
