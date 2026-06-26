import { Link } from 'react-router-dom';

import { Button, Card } from '@/components/ui';

export function NotFoundPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-50 px-4 py-10">
      <Card className="w-full max-w-md text-center">
        <p className="text-sm font-semibold text-brand-700">404</p>
        <h1 className="mt-2 text-2xl font-semibold text-slate-950">Página não encontrada</h1>
        <p className="mt-3 text-sm text-slate-600">
          O endereço acessado não existe, foi movido ou você não tem mais acesso ao recurso.
        </p>
        <Link to="/">
          <Button className="mt-6">Voltar ao início</Button>
        </Link>
      </Card>
    </main>
  );
}
