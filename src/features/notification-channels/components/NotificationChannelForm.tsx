import { zodResolver } from '@hookform/resolvers/zod';
import { useEffect } from 'react';
import { useForm } from 'react-hook-form';

import { Button, ErrorMessage, Input } from '@/components/ui';

import { useCreateNotificationChannel } from '../hooks/useCreateNotificationChannel';
import { useUpdateNotificationChannel } from '../hooks/useUpdateNotificationChannel';
import {
  type NotificationChannelFormData,
  notificationChannelSchema,
} from '../schemas/notificationChannelSchema';
import type { NotificationChannel } from '../types/notificationChannel';

type NotificationChannelFormProps = {
  channel?: NotificationChannel | null;
  onSuccess: (message: string) => void;
};

export function NotificationChannelForm({ channel, onSuccess }: NotificationChannelFormProps) {
  const createChannelMutation = useCreateNotificationChannel();
  const updateChannelMutation = useUpdateNotificationChannel();
  const isEditing = Boolean(channel);
  const isPending = createChannelMutation.isPending || updateChannelMutation.isPending;
  const isError = createChannelMutation.isError || updateChannelMutation.isError;
  const {
    formState: { errors },
    handleSubmit,
    register,
    reset,
    watch,
  } = useForm<NotificationChannelFormData>({
    resolver: zodResolver(notificationChannelSchema),
    defaultValues: {
      type: 'Webhook',
      name: '',
      destination: '',
    },
  });
  const selectedType = watch('type');

  useEffect(() => {
    reset({
      type: channel?.type ?? 'Webhook',
      name: channel?.name ?? '',
      destination: channel?.destination ?? '',
    });
  }, [channel, reset]);

  const handleSubmitChannel = handleSubmit(async (data) => {
    const request = {
      type: data.type,
      name: data.name.trim(),
      destination: data.destination.trim(),
    };

    if (channel) {
      await updateChannelMutation.mutateAsync({ id: channel.id, request });
      onSuccess('Canal atualizado com sucesso.');
      return;
    }

    await createChannelMutation.mutateAsync(request);
    reset();
    onSuccess('Canal criado com sucesso.');
  });

  return (
    <form className="space-y-4" onSubmit={handleSubmitChannel}>
      <div className="space-y-1.5">
        <label className="block text-sm font-medium text-slate-700" htmlFor="channel-type">
          Tipo
        </label>
        <select
          className="block min-h-10 w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm"
          id="channel-type"
          {...register('type')}
        >
          <option value="Webhook">Webhook</option>
          <option value="Email">Email</option>
        </select>
        {errors.type ? <p className="text-sm text-red-600">{errors.type.message}</p> : null}
      </div>
      <Input error={errors.name?.message} label="Nome" {...register('name')} />
      <Input
        error={errors.destination?.message}
        label={selectedType === 'Email' ? 'E-mail de destino' : 'URL do webhook'}
        {...register('destination')}
      />

      {isError ? (
        <ErrorMessage message="Não foi possível salvar o canal. Verifique os dados e tente novamente." />
      ) : null}

      <div className="flex justify-end">
        <Button isLoading={isPending} type="submit">
          {isEditing ? 'Salvar alterações' : 'Criar canal'}
        </Button>
      </div>
    </form>
  );
}
