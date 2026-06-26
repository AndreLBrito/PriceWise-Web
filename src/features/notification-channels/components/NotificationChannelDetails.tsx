import { ErrorMessage, Loading } from '@/components/ui';
import { formatDate } from '@/utils/formatDate';

import { useNotificationChannel } from '../hooks/useNotificationChannel';

type NotificationChannelDetailsProps = {
  channelId: string;
};

export function NotificationChannelDetails({ channelId }: NotificationChannelDetailsProps) {
  const channelQuery = useNotificationChannel(channelId);
  const channel = channelQuery.data;

  if (channelQuery.isLoading) {
    return <Loading label="Carregando canal..." />;
  }

  if (channelQuery.isError || !channel) {
    return <ErrorMessage message="Não foi possível carregar os detalhes do canal." />;
  }

  return (
    <dl className="grid gap-4 sm:grid-cols-2">
      <div>
        <dt className="text-sm font-medium text-slate-500">Nome</dt>
        <dd className="mt-1 font-semibold text-slate-950">{channel.name}</dd>
      </div>
      <div>
        <dt className="text-sm font-medium text-slate-500">Tipo</dt>
        <dd className="mt-1 text-slate-900">{channel.type}</dd>
      </div>
      <div className="sm:col-span-2">
        <dt className="text-sm font-medium text-slate-500">Destino</dt>
        <dd className="mt-1 break-all text-slate-900">{channel.destination}</dd>
      </div>
      <div>
        <dt className="text-sm font-medium text-slate-500">Status</dt>
        <dd className="mt-1 text-slate-900">{channel.isActive ? 'Ativo' : 'Inativo'}</dd>
      </div>
      <div>
        <dt className="text-sm font-medium text-slate-500">Criado em</dt>
        <dd className="mt-1 text-slate-900">{formatDate(channel.createdAt)}</dd>
      </div>
    </dl>
  );
}
