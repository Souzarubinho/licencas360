import { Bell, AlertTriangle, CheckCircle, Info } from 'lucide-react';

export default function NotificacoesPage() {
  const notificacoes = [
    { id: 1, type: 'danger', title: 'Licença Vencida', desc: 'Corpo de Bombeiros - Tech Solutions LTDA (Filial Centro) venceu hoje.', time: 'Há 2 horas', icon: AlertTriangle },
    { id: 2, type: 'warning', title: 'Atenção: Vencimento Próximo', desc: 'Vigilância Sanitária - Matriz vencerá em 4 dias.', time: 'Há 5 horas', icon: Info },
    { id: 3, type: 'success', title: 'Upload Concluído', desc: 'Alvará_de_funcionamento_2026.pdf enviado com sucesso.', time: 'Ontem', icon: CheckCircle },
  ];

  return (
    <div className="max-w-3xl mx-auto py-8">
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-2xl font-bold text-foreground flex items-center">
          <Bell className="w-6 h-6 mr-3 text-primary" />
          Central de Notificações
        </h1>
        <button className="text-sm text-primary font-medium hover:underline">Marcar todas como lidas</button>
      </div>

      <div className="space-y-4">
        {notificacoes.map(notif => {
          const Icon = notif.icon;
          const colorClass = notif.type === 'danger' ? 'text-danger bg-danger/10 border-danger/20' : 
                             notif.type === 'warning' ? 'text-warning bg-warning/10 border-warning/20' : 
                             'text-success bg-success/10 border-success/20';

          return (
            <div key={notif.id} className="bg-card border border-card-border rounded-xl p-5 shadow-sm flex items-start gap-4 hover:border-primary/50 transition-colors cursor-pointer">
              <div className={`w-10 h-10 rounded-lg flex items-center justify-center shrink-0 border ${colorClass}`}>
                <Icon className="w-5 h-5" />
              </div>
              <div className="flex-1">
                <div className="flex justify-between items-start mb-1">
                  <h3 className="font-bold text-foreground text-sm">{notif.title}</h3>
                  <span className="text-xs text-muted">{notif.time}</span>
                </div>
                <p className="text-sm text-muted">{notif.desc}</p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
