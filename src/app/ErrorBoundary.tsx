import { Component, type ErrorInfo, type ReactNode } from 'react';
import { Link } from 'react-router-dom';

import { Button, Card } from '@/components/ui';

type ErrorBoundaryProps = {
  children: ReactNode;
};

type ErrorBoundaryState = {
  hasError: boolean;
};

export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = {
    hasError: false,
  };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error(error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <main className="flex min-h-screen items-center justify-center bg-slate-50 px-4 py-10">
          <Card className="w-full max-w-md text-center">
            <p className="text-sm font-semibold text-red-700">Erro inesperado</p>
            <h1 className="mt-2 text-2xl font-semibold text-slate-950">Algo saiu do planejado</h1>
            <p className="mt-3 text-sm text-slate-600">
              Atualize a página ou volte ao início para continuar usando o PriceWise.
            </p>
            <Link to="/">
              <Button className="mt-6">Voltar ao início</Button>
            </Link>
          </Card>
        </main>
      );
    }

    return this.props.children;
  }
}
