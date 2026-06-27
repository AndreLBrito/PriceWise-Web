import { Link } from 'react-router-dom';
import { SearchX } from 'lucide-react';

import { Button, Card } from '@/components/ui';

export function NotFoundPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-canvas px-4 py-10">
      <Card className="w-full max-w-md text-center">
        <span className="mx-auto flex size-14 items-center justify-center rounded-2xl bg-brand-50 text-brand-600 ring-1 ring-brand-100">
          <SearchX className="size-7" />
        </span>
        <p className="mt-5 text-sm font-semibold text-brand-700">Erro 404</p>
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
