import { Link } from 'react-router-dom';

import { Button, Card } from '@/components/ui';

export function ServerErrorPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-50 px-4 py-10">
      <Card className="w-full max-w-md text-center">
        <p className="text-sm font-semibold text-red-700">500</p>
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
