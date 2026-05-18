'use client';

import { useState } from 'react';
import { User, Building2, ShieldCheck, Bell, CreditCard, Save } from 'lucide-react';
import { toast } from 'sonner';

export default function ConfiguracoesPage() {
  const [activeTab, setActiveTab] = useState('perfil');

  const tabs = [
    { id: 'perfil', label: 'Meu Perfil', icon: User },
    { id: 'empresa', label: 'Dados da Empresa', icon: Building2 },
    { id: 'seguranca', label: 'Segurança e Acesso', icon: ShieldCheck },
    { id: 'notificacoes', label: 'Notificações', icon: Bell },
    { id: 'assinatura', label: 'Assinatura e Pagamento', icon: CreditCard },
  ];

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success('Configurações salvas com sucesso!');
  };

  return (
    <div className="max-w-[1400px] mx-auto pb-12">
      <div className="flex gap-8">
        
        {/* Sidebar Configuracoes */}
        <div className="w-72 shrink-0">
          <div className="bg-card border border-card-border rounded-xl shadow-sm overflow-hidden">
            <div className="p-4 border-b border-card-border bg-slate-50">
              <h2 className="font-bold text-foreground">Ajustes do Sistema</h2>
              <p className="text-xs text-muted mt-0.5">Gerencie suas preferências</p>
            </div>
            <div className="p-2 flex flex-col gap-1">
              {tabs.map(tab => {
                const Icon = tab.icon;
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors text-left ${isActive ? 'bg-primary/10 text-primary' : 'text-muted hover:bg-slate-50 hover:text-foreground'}`}
                  >
                    <Icon className={`w-5 h-5 ${isActive ? 'text-primary' : 'text-slate-400'}`} />
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Content Area */}
        <div className="flex-1">
          <div className="bg-card border border-card-border rounded-xl shadow-sm p-8">
            
            {activeTab === 'perfil' && (
              <form onSubmit={handleSave} className="animate-in fade-in duration-300">
                <h3 className="text-xl font-bold text-foreground mb-6">Meu Perfil</h3>
                <div className="flex items-center gap-6 mb-8">
                  <div className="w-24 h-24 rounded-full bg-[#1e40af] text-white flex items-center justify-center text-3xl font-bold">
                    AG
                  </div>
                  <div>
                    <button type="button" className="px-4 py-2 border border-card-border rounded-lg text-sm font-medium text-foreground hover:bg-slate-50 transition-colors">
                      Alterar Foto
                    </button>
                    <p className="text-xs text-muted mt-2">JPG, GIF ou PNG. Máximo de 2MB.</p>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-6 mb-6">
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-1">Nome Completo</label>
                    <input type="text" defaultValue="Admin Geral" className="w-full px-4 py-2 bg-background border border-card-border rounded-lg text-sm focus:outline-none focus:border-primary" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-1">E-mail</label>
                    <input type="email" defaultValue="admin@empresa.com" className="w-full px-4 py-2 bg-background border border-card-border rounded-lg text-sm focus:outline-none focus:border-primary" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-1">Telefone</label>
                    <input type="text" defaultValue="(11) 99999-9999" className="w-full px-4 py-2 bg-background border border-card-border rounded-lg text-sm focus:outline-none focus:border-primary" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-1">Cargo</label>
                    <input type="text" defaultValue="CEO" className="w-full px-4 py-2 bg-background border border-card-border rounded-lg text-sm focus:outline-none focus:border-primary" />
                  </div>
                </div>
                <div className="flex justify-end pt-6 border-t border-card-border mt-8">
                  <button type="submit" className="flex items-center bg-primary hover:bg-primary-hover text-white font-medium py-2.5 px-6 rounded-xl transition-colors shadow-sm">
                    <Save className="w-4 h-4 mr-2" />
                    Salvar Alterações
                  </button>
                </div>
              </form>
            )}

            {activeTab === 'empresa' && (
              <form onSubmit={handleSave} className="animate-in fade-in duration-300">
                <h3 className="text-xl font-bold text-foreground mb-6">Dados da Empresa Matriz</h3>
                <div className="grid grid-cols-2 gap-6 mb-6">
                  <div className="col-span-2">
                    <label className="block text-sm font-medium text-foreground mb-1">Razão Social</label>
                    <input type="text" defaultValue="Tech Solutions Holding LTDA" className="w-full px-4 py-2 bg-background border border-card-border rounded-lg text-sm focus:outline-none focus:border-primary" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-1">CNPJ</label>
                    <input type="text" defaultValue="12.345.678/0001-90" className="w-full px-4 py-2 bg-background border border-card-border rounded-lg text-sm focus:outline-none focus:border-primary" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-1">Inscrição Estadual</label>
                    <input type="text" defaultValue="123.456.789.000" className="w-full px-4 py-2 bg-background border border-card-border rounded-lg text-sm focus:outline-none focus:border-primary" />
                  </div>
                  <div className="col-span-2">
                    <label className="block text-sm font-medium text-foreground mb-1">Endereço Completo</label>
                    <input type="text" defaultValue="Av. Paulista, 1000, Bela Vista, São Paulo - SP" className="w-full px-4 py-2 bg-background border border-card-border rounded-lg text-sm focus:outline-none focus:border-primary" />
                  </div>
                </div>
                <div className="flex justify-end pt-6 border-t border-card-border mt-8">
                  <button type="submit" className="flex items-center bg-primary hover:bg-primary-hover text-white font-medium py-2.5 px-6 rounded-xl transition-colors shadow-sm">
                    <Save className="w-4 h-4 mr-2" />
                    Salvar Alterações
                  </button>
                </div>
              </form>
            )}

            {activeTab === 'seguranca' && (
              <form onSubmit={handleSave} className="animate-in fade-in duration-300">
                <h3 className="text-xl font-bold text-foreground mb-6">Segurança da Conta</h3>
                <div className="space-y-6">
                  <div>
                    <h4 className="text-sm font-bold text-foreground mb-4">Alterar Senha</h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                       <div>
                         <label className="block text-sm font-medium text-foreground mb-1">Senha Atual</label>
                         <input type="password" placeholder="••••••••" className="w-full px-4 py-2 bg-background border border-card-border rounded-lg text-sm focus:outline-none focus:border-primary" />
                       </div>
                       <div className="col-span-2 grid grid-cols-2 gap-4">
                         <div>
                           <label className="block text-sm font-medium text-foreground mb-1">Nova Senha</label>
                           <input type="password" placeholder="••••••••" className="w-full px-4 py-2 bg-background border border-card-border rounded-lg text-sm focus:outline-none focus:border-primary" />
                         </div>
                         <div>
                           <label className="block text-sm font-medium text-foreground mb-1">Confirmar Nova Senha</label>
                           <input type="password" placeholder="••••••••" className="w-full px-4 py-2 bg-background border border-card-border rounded-lg text-sm focus:outline-none focus:border-primary" />
                         </div>
                       </div>
                    </div>
                  </div>
                  
                  <div className="pt-6 border-t border-card-border">
                    <h4 className="text-sm font-bold text-foreground mb-2">Autenticação em Duas Etapas (2FA)</h4>
                    <p className="text-sm text-muted mb-4">Aumente a segurança da sua conta exigindo um código adicional ao fazer login.</p>
                    <button type="button" onClick={() => toast.info('Configuração de 2FA em desenvolvimento.')} className="px-4 py-2 border border-primary text-primary rounded-lg text-sm font-medium hover:bg-primary/5 transition-colors">
                      Ativar 2FA
                    </button>
                  </div>
                </div>
                <div className="flex justify-end pt-6 border-t border-card-border mt-8">
                  <button type="submit" className="flex items-center bg-primary hover:bg-primary-hover text-white font-medium py-2.5 px-6 rounded-xl transition-colors shadow-sm">
                    <Save className="w-4 h-4 mr-2" />
                    Salvar Alterações
                  </button>
                </div>
              </form>
            )}

            {activeTab === 'notificacoes' && (
              <div className="animate-in fade-in duration-300">
                <h3 className="text-xl font-bold text-foreground mb-6">Preferências de Notificação</h3>
                <div className="space-y-4">
                  {[
                    { title: 'Vencimento de Licenças', desc: 'Ser avisado 30 e 15 dias antes.' },
                    { title: 'Novos Documentos Anexados', desc: 'Quando sua equipe fizer upload de um novo arquivo.' },
                    { title: 'Eventos da Agenda', desc: 'Resumo diário por e-mail dos eventos do dia.' },
                    { title: 'Atualizações do Sistema', desc: 'Novidades e manutenções do Licenças360.' },
                  ].map((notif, i) => (
                    <div key={i} className="flex items-center justify-between p-4 border border-card-border rounded-lg bg-slate-50">
                      <div>
                        <h4 className="font-medium text-foreground text-sm">{notif.title}</h4>
                        <p className="text-xs text-muted">{notif.desc}</p>
                      </div>
                      <label className="relative inline-flex items-center cursor-pointer">
                        <input type="checkbox" className="sr-only peer" defaultChecked />
                        <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
                      </label>
                    </div>
                  ))}
                </div>
                <div className="flex justify-end pt-6 border-t border-card-border mt-8">
                  <button onClick={() => toast.success('Preferências atualizadas.')} className="flex items-center bg-primary hover:bg-primary-hover text-white font-medium py-2.5 px-6 rounded-xl transition-colors shadow-sm">
                    <Save className="w-4 h-4 mr-2" />
                    Salvar Alterações
                  </button>
                </div>
              </div>
            )}

            {activeTab === 'assinatura' && (
              <div className="animate-in fade-in duration-300">
                <h3 className="text-xl font-bold text-foreground mb-6">Assinatura Atual</h3>
                <div className="bg-primary/5 border border-primary/20 rounded-xl p-6 mb-6">
                  <div className="flex justify-between items-center mb-4">
                    <div>
                      <h4 className="text-lg font-bold text-primary">Plano Enterprise</h4>
                      <p className="text-sm text-muted">Acesso ilimitado a licenças e empresas.</p>
                    </div>
                    <span className="bg-success text-white px-3 py-1 text-xs font-bold rounded-full uppercase">Ativo</span>
                  </div>
                  <p className="text-2xl font-bold text-foreground">R$ 499<span className="text-sm font-normal text-muted">/mês</span></p>
                </div>
                
                <h4 className="font-bold text-foreground mb-4">Método de Pagamento</h4>
                <div className="flex items-center justify-between p-4 border border-card-border rounded-lg mb-4">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-8 bg-slate-200 rounded flex items-center justify-center font-bold text-[10px] text-slate-500">VISA</div>
                    <div>
                      <p className="font-medium text-foreground text-sm">•••• •••• •••• 4242</p>
                      <p className="text-xs text-muted">Expira em 12/2028</p>
                    </div>
                  </div>
                  <button onClick={() => toast.info('Abre formulário de cartão de crédito')} className="text-sm text-primary font-medium hover:underline">Alterar</button>
                </div>
              </div>
            )}

          </div>
        </div>

      </div>
    </div>
  );
}
