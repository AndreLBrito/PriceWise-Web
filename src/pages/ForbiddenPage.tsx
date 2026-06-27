import { Link } from 'react-router-dom';
import { ShieldX } from 'lucide-react';

import { Button, Card } from '@/components/ui';

export function ForbiddenPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-canvas px-4 py-10">
      <Card className="w-full max-w-md text-center">
        <span className="mx-auto flex size-14 items-center justify-center rounded-2xl bg-amber-50 text-amber-600 ring-1 ring-amber-200">
          <ShieldX className="size-7" />
        </span>
        <p className="mt-5 text-sm font-semibold text-amber-700">Erro 403</p>
        <h1 className="mt-2 text-2xl font-semibold text-slate-950">Acesso restrito</h1>
        <p className="mt-3 text-sm text-slate-600">
          Você não possui permissão para acessar esta área.
        </p>
        <Link to="/">
          <Button className="mt-6">Voltar ao Dashboard</Button>
        </Link>
      </Card>
    </main>
  );
}
