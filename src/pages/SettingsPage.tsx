import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';

import {
  Button,
  Card,
  ErrorMessage,
  FeedbackMessage,
  Input,
  PageHeader,
  StatusChip,
} from '@/components/ui';
import { useToast } from '@/components/ui/useToast';
import { useAuth } from '@/features/auth/hooks/useAuth';
import { useChangePassword } from '@/features/auth/hooks/useChangePassword';
import {
  type ChangePasswordFormData,
  changePasswordSchema,
} from '@/features/auth/schemas/changePasswordSchema';
import { formatDate } from '@/utils/formatDate';

export function SettingsPage() {
  const { logout, user } = useAuth();
  const { showToast } = useToast();
  const changePasswordMutation = useChangePassword();
  const {
    formState: { errors },
    handleSubmit,
    register,
    reset,
  } = useForm<ChangePasswordFormData>({
    resolver: zodResolver(changePasswordSchema),
    defaultValues: {
      currentPassword: '',
      newPassword: '',
      confirmPassword: '',
    },
  });

  const handleChangePassword = handleSubmit(async (data) => {
    try {
      await changePasswordMutation.mutateAsync({
        currentPassword: data.currentPassword,
        newPassword: data.newPassword,
      });
      reset();
      showToast('Senha alterada com sucesso.');
    } catch {
      showToast('Não foi possível alterar a senha. Verifique os dados.', 'error');
    }
  });

  return (
    <div className="space-y-6">
      <PageHeader
        description="Gerencie sua conta, segurança e preferências da aplicação."
        title="Configurações"
      />

      <section className="grid gap-6 xl:grid-cols-[1fr_1fr]">
        <Card className="space-y-5">
          <div>
            <h2 className="text-base font-semibold text-slate-950">Minha Conta</h2>
            <p className="mt-1 text-sm text-slate-600">Informações do usuário autenticado.</p>
          </div>
          <dl className="grid gap-4 sm:grid-cols-2">
            <div>
              <dt className="text-sm font-medium text-slate-500">Nome</dt>
              <dd className="mt-1 font-semibold text-slate-950">{user?.name ?? '-'}</dd>
            </div>
            <div>
              <dt className="text-sm font-medium text-slate-500">Perfil</dt>
              <dd className="mt-1">
                <StatusChip status={user?.role ?? '-'} />
              </dd>
            </div>
            <div className="sm:col-span-2">
              <dt className="text-sm font-medium text-slate-500">E-mail</dt>
              <dd className="mt-1 text-slate-900">{user?.email ?? '-'}</dd>
            </div>
            <div className="sm:col-span-2">
              <dt className="text-sm font-medium text-slate-500">Criado em</dt>
              <dd className="mt-1 text-slate-900">
                {user?.createdAtUtc ? formatDate(user.createdAtUtc) : '-'}
              </dd>
            </div>
          </dl>
          <Button onClick={logout} variant="secondary">
            Sair da conta
          </Button>
        </Card>

        <Card>
          <div className="mb-5">
            <h2 className="text-base font-semibold text-slate-950">Alterar senha</h2>
            <p className="mt-1 text-sm text-slate-600">
              Atualize sua senha de acesso à plataforma.
            </p>
          </div>
          <form className="space-y-4" onSubmit={handleChangePassword}>
            <Input
              error={errors.currentPassword?.message}
              label="Senha atual"
              type="password"
              {...register('currentPassword')}
            />
            <Input
              error={errors.newPassword?.message}
              label="Nova senha"
              type="password"
              {...register('newPassword')}
            />
            <Input
              error={errors.confirmPassword?.message}
              label="Confirmar nova senha"
              type="password"
              {...register('confirmPassword')}
            />
            {changePasswordMutation.isSuccess ? (
              <FeedbackMessage message="Senha alterada com sucesso." />
            ) : null}
            {changePasswordMutation.isError ? (
              <ErrorMessage message="Não foi possível alterar a senha. Verifique os dados." />
            ) : null}
            <div className="flex justify-end">
              <Button isLoading={changePasswordMutation.isPending} type="submit">
                Alterar senha
              </Button>
            </div>
          </form>
        </Card>
      </section>

      <Card>
        <h2 className="text-base font-semibold text-slate-950">Tema</h2>
        <p className="mt-1 text-sm text-slate-600">
          Preferências de tema estão preparadas para futura implementação.
        </p>
        <div className="mt-4 flex gap-2">
          <StatusChip status="Claro" />
          <StatusChip status="Escuro em breve" />
        </div>
      </Card>
    </div>
  );
}
