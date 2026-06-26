import { Button } from '@/components/ui';
import { formatDate } from '@/utils/formatDate';

import type { NotificationChannel } from '../types/notificationChannel';

type NotificationChannelsTableProps = {
  channels: NotificationChannel[];
  onDelete: (channel: NotificationChannel) => void;
  onEdit: (channel: NotificationChannel) => void;
  onView: (id: string) => void;
};

export function NotificationChannelsTable({
  channels,
  onDelete,
  onEdit,
  onView,
}: NotificationChannelsTableProps) {
  return (
    <div className="overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm shadow-slate-200/50">
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-slate-200">
          <thead className="bg-slate-50">
            <tr>
              <th className="px-4 py-3 text-left text-xs font-semibold uppercase text-slate-500">
                Nome
              </th>
              <th className="px-4 py-3 text-left text-xs font-semibold uppercase text-slate-500">
                Tipo
              </th>
              <th className="px-4 py-3 text-left text-xs font-semibold uppercase text-slate-500">
                Destino
              </th>
              <th className="px-4 py-3 text-left text-xs font-semibold uppercase text-slate-500">
                Status
              </th>
              <th className="px-4 py-3 text-left text-xs font-semibold uppercase text-slate-500">
                Criado em
              </th>
              <th className="px-4 py-3 text-right text-xs font-semibold uppercase text-slate-500">
                Ações
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 bg-white">
            {channels.map((channel) => (
              <tr className="hover:bg-slate-50" key={channel.id}>
                <td className="px-4 py-4 font-medium text-slate-950">{channel.name}</td>
                <td className="px-4 py-4 text-sm text-slate-600">{channel.type}</td>
                <td className="px-4 py-4 text-sm text-slate-600">{channel.destination}</td>
                <td className="px-4 py-4">
                  <span className="rounded-full bg-brand-50 px-2.5 py-1 text-xs font-semibold text-brand-700 ring-1 ring-brand-100">
                    {channel.isActive ? 'Ativo' : 'Inativo'}
                  </span>
                </td>
                <td className="px-4 py-4 text-sm text-slate-600">
                  {formatDate(channel.createdAt)}
                </td>
                <td className="px-4 py-4">
                  <div className="flex justify-end gap-2">
                    <Button onClick={() => onView(channel.id)} variant="ghost">
                      Detalhes
                    </Button>
                    <Button onClick={() => onEdit(channel)} variant="secondary">
                      Editar
                    </Button>
                    <Button onClick={() => onDelete(channel)} variant="ghost">
                      Remover
                    </Button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
