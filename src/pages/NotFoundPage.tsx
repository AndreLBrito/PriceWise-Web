import { Link } from 'react-router-dom';

import { Card } from '@/components/ui';

export function NotFoundPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-50 px-4 py-10">
      <Card className="w-full max-w-md text-center">
        <p className="text-sm font-semibold text-brand-700">404</p>
        <h1 className="mt-2 text-2xl font-semibold text-slate-950">Página não encontrada</h1>
        <p className="mt-3 text-sm text-slate-600">O endereço acessado não existe ou foi movido.</p>
        <Link
          className="mt-6 inline-flex min-h-10 items-center justify-center rounded-md bg-brand-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-brand-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600"
          to="/"
        >
          Voltar ao início
        </Link>
      </Card>
    </main>
  );
}
