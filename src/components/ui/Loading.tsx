type LoadingProps = {
  label?: string;
};

export function Loading({ label = 'Carregando...' }: LoadingProps) {
  return (
    <div className="flex min-h-40 items-center justify-center text-sm font-medium text-slate-600">
      {label}
    </div>
  );
}
