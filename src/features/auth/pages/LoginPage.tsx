import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { BarChart3, BellRing, ShieldCheck, TrendingDown } from 'lucide-react';
import { useLocation, useNavigate } from 'react-router-dom';

import { Button, Card, ErrorMessage, Input } from '@/components/ui';

import { useLogin } from '../hooks/useLogin';
import { type LoginFormData, loginSchema } from '../schemas/loginSchema';

type LoginLocationState = {
  from?: {
    pathname?: string;
  };
};

export function LoginPage() {
  const location = useLocation();
  const navigate = useNavigate();
  const loginMutation = useLogin();
  const {
    formState: { errors },
    handleSubmit,
    register,
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: '',
      password: '',
    },
  });

  const handleLogin = handleSubmit(async (data) => {
    try {
      await loginMutation.mutateAsync(data);
    } catch {
      return;
    }

    const state = location.state as LoginLocationState | null;
    navigate(state?.from?.pathname ?? '/', { replace: true });
  });

  return (
    <div className="mx-auto grid w-full max-w-5xl overflow-hidden rounded-2xl border border-white/10 bg-white shadow-2xl shadow-slate-950/40 lg:grid-cols-[1fr_420px]">
      <section className="relative hidden overflow-hidden bg-gradient-to-br from-slate-900 via-slate-900 to-blue-950 p-10 text-white lg:flex lg:flex-col lg:justify-between">
        <div>
          <div className="flex size-12 items-center justify-center rounded-xl bg-brand-600 shadow-lg shadow-blue-950/40">
            <ShieldCheck className="size-6" />
          </div>
          <h1 className="mt-8 max-w-md text-3xl font-semibold leading-tight">
            Monitore preços com clareza e rapidez.
          </h1>
          <p className="mt-4 max-w-md text-sm leading-6 text-slate-300">
            Uma base visual limpa para acompanhar produtos, lojas e alertas do PriceWise.
          </p>
        </div>

        <div className="grid grid-cols-3 gap-3 text-sm">
          <div className="rounded-xl border border-white/10 bg-white/[0.06] p-4">
            <BarChart3 className="size-5 text-blue-300" />
            <p className="mt-3 font-semibold">Visão central</p>
          </div>
          <div className="rounded-xl border border-white/10 bg-white/[0.06] p-4">
            <BellRing className="size-5 text-amber-300" />
            <p className="mt-3 font-semibold">Alertas ágeis</p>
          </div>
          <div className="rounded-xl border border-white/10 bg-white/[0.06] p-4">
            <TrendingDown className="size-5 text-emerald-300" />
            <p className="mt-3 font-semibold">Economia real</p>
          </div>
        </div>
      </section>

      <Card className="rounded-none border-0 p-6 shadow-none sm:p-8">
        <div className="mb-8 space-y-2">
          <p className="text-sm font-semibold text-brand-700">PriceWise</p>
          <h2 className="text-2xl font-semibold text-slate-950">Entrar na plataforma</h2>
          <p className="text-sm leading-6 text-slate-600">
            Acesse com suas credenciais da PriceWise API.
          </p>
        </div>

        <form className="space-y-4" onSubmit={handleLogin}>
          <Input
            autoComplete="email"
            error={errors.email?.message}
            label="E-mail"
            placeholder="voce@empresa.com"
            type="email"
            {...register('email')}
          />
          <Input
            autoComplete="current-password"
            error={errors.password?.message}
            label="Senha"
            placeholder="Sua senha"
            type="password"
            {...register('password')}
          />

          {loginMutation.isError ? (
            <ErrorMessage
              message={
                loginMutation.error.message ||
                'Não foi possível entrar. Verifique seu e-mail e senha.'
              }
            />
          ) : null}

          <Button className="w-full" isLoading={loginMutation.isPending} type="submit">
            Entrar
          </Button>
        </form>
      </Card>
    </div>
  );
}
