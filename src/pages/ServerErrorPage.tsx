import { Link } from 'react-router-dom';
import { ServerCrash } from 'lucide-react';

import { Button, Card } from '@/components/ui';

export function ServerErrorPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-canvas px-4 py-10">
      <Card className="w-full max-w-md text-center">
        <span className="mx-auto flex size-14 items-center justify-center rounded-2xl bg-red-50 text-red-600 ring-1 ring-red-200">
          <ServerCrash className="size-7" />
        </span>
        <p className="mt-5 text-sm font-semibold text-red-700">Erro 500</p>
        <h1 className="mt-2 text-2xl font-semibold text-slate-950">Erro ao carregar</h1>
        <p className="mt-3 text-sm text-slate-600">
          Não foi possível concluir a operação. Tente novamente em instantes.
        </p>
        <Link to="/">
          <Button className="mt-6">Voltar ao início</Button>
        </Link>
      </Card>
    </main>
  );
}
