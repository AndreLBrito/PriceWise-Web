type LoadingProps = {
  label?: string;
};

export function Loading({ label = 'Carregando...' }: LoadingProps) {
  return (
    <div className="flex min-h-40 flex-col items-center justify-center gap-3 text-sm font-medium text-slate-500">
      <span className="flex size-11 items-center justify-center rounded-xl bg-brand-50 text-brand-600">
        <LoaderCircle className="size-5 animate-spin" />
      </span>
      {label}
    </div>
  );
}
import { LoaderCircle } from 'lucide-react';
