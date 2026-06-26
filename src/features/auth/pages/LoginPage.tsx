import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';

import { Button, Card, ErrorMessage, Input } from '@/components/ui';

import { useLogin } from '../hooks/useLogin';
import { type LoginFormData, loginSchema } from '../schemas/loginSchema';

export function LoginPage() {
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
    await loginMutation.mutateAsync(data);
    navigate('/');
  });

  return (
    <Card className="w-full max-w-md">
      <div className="mb-6 space-y-2">
        <p className="text-sm font-semibold text-brand-700">PriceWise</p>
        <h1 className="text-2xl font-semibold text-slate-950">Entrar na plataforma</h1>
        <p className="text-sm text-slate-600">
          Acesse sua conta para acompanhar produtos, lojas e alertas.
        </p>
      </div>

      <form className="space-y-4" onSubmit={handleLogin}>
        <Input
          autoComplete="email"
          error={errors.email?.message}
          label="E-mail"
          type="email"
          {...register('email')}
        />
        <Input
          autoComplete="current-password"
          error={errors.password?.message}
          label="Senha"
          type="password"
          {...register('password')}
        />

        {loginMutation.isError ? (
          <ErrorMessage message="Não foi possível entrar. Verifique seus dados e tente novamente." />
        ) : null}

        <Button className="w-full" isLoading={loginMutation.isPending} type="submit">
          Entrar
        </Button>
      </form>
    </Card>
  );
}
