import { Link } from 'react-router-dom';

import { Button, Card } from '@/components/ui';

export function ForbiddenPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-50 px-4 py-10">
      <Card className="w-full max-w-md text-center">
        <p className="text-sm font-semibold text-amber-700">403</p>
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
