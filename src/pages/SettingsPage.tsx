import { Card, PageHeader } from '@/components/ui';

export function SettingsPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        description="Base preparada para preferências da conta e configurações da aplicação."
        title="Configurações"
      />
      <Card>
        <p className="text-sm text-slate-600">
          As opções de configuração serão adicionadas depois.
        </p>
      </Card>
    </div>
  );
}
