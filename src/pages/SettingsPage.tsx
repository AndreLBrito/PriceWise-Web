import { Card, PageHeader } from '@/components/ui';

export function SettingsPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        description="Base preparada para preferências da conta, integrações e comportamento da aplicação."
        title="Configurações"
      />
      <Card className="space-y-4">
        <div className="flex items-center justify-between gap-4 border-b border-slate-100 pb-4">
          <div>
            <p className="font-medium text-slate-950">Conexão com a API</p>
            <p className="mt-1 text-sm text-slate-600">
              A URL será lida de VITE_API_BASE_URL quando a integração for ativada.
            </p>
          </div>
          <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700">
            Preparado
          </span>
        </div>
        <div>
          <p className="font-medium text-slate-950">Notificações</p>
          <p className="mt-1 text-sm text-slate-600">
            Preferências de envio serão configuradas nas próximas etapas.
          </p>
        </div>
      </Card>
    </div>
  );
}
