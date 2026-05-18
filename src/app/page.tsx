'use client';

import { useState } from 'react';
import { 
  FileText, CheckCircle, Clock, AlertTriangle, 
  Building2, Calendar as CalendarIcon, User, AlertCircle, Save
} from 'lucide-react';
import Link from 'next/link';
import { toast } from 'sonner';
import { Modal } from '@/components/Modal';

export default function Dashboard() {
  const [activeModal, setActiveModal] = useState<'renovar' | 'detalhes' | 'evento' | null>(null);
  const [modalData, setModalData] = useState<any>(null);

  const openRenovarModal = (licencaName: string) => {
    setModalData({ name: licencaName });
    setActiveModal('renovar');
  };

  const openDetalhesModal = (licencaName: string) => {
    setModalData({ name: licencaName });
    setActiveModal('detalhes');
  };

  const openEventoModal = (eventoName: string) => {
    setModalData({ name: eventoName });
    setActiveModal('evento');
  };

  return (
    <>
      <div className="max-w-[1400px] mx-auto pb-12">
        
        {/* 1. Stat Cards Row */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          
          {/* Card 1 */}
          <div className="bg-card border border-card-border rounded-2xl p-6 shadow-sm flex items-start justify-between">
            <div>
              <p className="text-sm font-medium text-muted mb-1">Total de Licenças</p>
              <p className="text-3xl font-bold text-foreground mb-3">38</p>
              <p className="text-xs text-muted">Em todas as empresas</p>
              <p className="text-xs text-success font-medium mt-1">↑ 12% este mês</p>
            </div>
            <div className="w-12 h-12 rounded-xl bg-[#00c4cc] flex items-center justify-center text-white shrink-0">
              <FileText className="w-6 h-6" />
            </div>
          </div>

          {/* Card 2 */}
          <div className="bg-card border border-card-border rounded-2xl p-6 shadow-sm flex items-start justify-between">
            <div>
              <p className="text-sm font-medium text-muted mb-1">Licenças Ativas</p>
              <p className="text-3xl font-bold text-foreground mb-3">30</p>
              <p className="text-xs text-muted">78.9% do total</p>
            </div>
            <div className="w-12 h-12 rounded-xl bg-success flex items-center justify-center text-white shrink-0">
              <CheckCircle className="w-6 h-6" />
            </div>
          </div>

          {/* Card 3 */}
          <div className="bg-card border border-card-border rounded-2xl p-6 shadow-sm flex items-start justify-between">
            <div>
              <p className="text-sm font-medium text-muted mb-1">Vencendo em 30 dias</p>
              <p className="text-3xl font-bold text-foreground mb-3">5</p>
              <p className="text-xs text-muted">Requer atenção</p>
              <p className="text-xs text-danger font-medium mt-1">↓ 2% este mês</p>
            </div>
            <div className="w-12 h-12 rounded-xl bg-warning flex items-center justify-center text-white shrink-0">
              <Clock className="w-6 h-6" />
            </div>
          </div>

          {/* Card 4 */}
          <div className="bg-card border border-card-border rounded-2xl p-6 shadow-sm flex items-start justify-between">
            <div>
              <p className="text-sm font-medium text-muted mb-1">Licenças Vencidas</p>
              <p className="text-3xl font-bold text-foreground mb-3">3</p>
              <p className="text-xs text-muted">Ação imediata</p>
            </div>
            <div className="w-12 h-12 rounded-xl bg-danger flex items-center justify-center text-white shrink-0">
              <AlertTriangle className="w-6 h-6" />
            </div>
          </div>

        </div>

        {/* 2. Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Left Column (Requires Attention) */}
          <div className="lg:col-span-2">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-bold text-foreground">Licenças que Requerem Atenção</h2>
              <Link href="/licencas" className="text-sm text-primary font-medium hover:underline">Ver todas</Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              
              {/* Attention Card 1 (Red) */}
              <div className="bg-card border border-card-border border-l-4 border-l-danger rounded-xl p-5 shadow-sm">
                <div className="flex justify-between items-start mb-4">
                  <div className="flex items-center gap-2">
                    <FileText className="w-5 h-5 text-[#475569]" />
                    <h3 className="font-bold text-foreground">Corpo de Bombeiros</h3>
                  </div>
                  <div className="text-right">
                    <span className="bg-danger text-white text-[10px] font-bold px-2 py-1 rounded-full uppercase tracking-wider">Vencida</span>
                    <p className="text-xs text-danger font-medium mt-1">0 dias atrás</p>
                  </div>
                </div>
                
                <div className="space-y-2 mb-6">
                  <div className="flex items-center text-xs text-muted">
                    <Building2 className="w-4 h-4 mr-2" />
                    Tech Solutions LTDA • Filial Centro
                  </div>
                  <div className="flex items-center text-xs text-muted">
                    <CalendarIcon className="w-4 h-4 mr-2" />
                    Vence em 01/02/2026
                  </div>
                  <div className="flex items-center text-xs text-muted">
                    <User className="w-4 h-4 mr-2" />
                    Responsável: Maria Santos
                  </div>
                </div>

                <div className="flex gap-3">
                  <button onClick={() => openDetalhesModal('Corpo de Bombeiros')} className="flex-1 border border-card-border text-foreground text-sm font-medium py-2 rounded-lg hover:bg-slate-50 transition-colors">
                    Ver Detalhes
                  </button>
                  <button onClick={() => openRenovarModal('Corpo de Bombeiros')} className="flex-1 bg-[#ff8a00] hover:bg-[#e67c00] text-white text-sm font-bold py-2 rounded-lg transition-colors">
                    Renovar
                  </button>
                </div>
              </div>

              {/* Attention Card 2 (Yellow) */}
              <div className="bg-card border border-card-border border-l-4 border-l-warning rounded-xl p-5 shadow-sm">
                <div className="flex justify-between items-start mb-4">
                  <div className="flex items-center gap-2">
                    <FileText className="w-5 h-5 text-[#475569]" />
                    <h3 className="font-bold text-foreground">Vigilância Sanitária</h3>
                  </div>
                  <div className="text-right">
                    <span className="bg-sidebar-bg text-white text-[10px] font-bold px-2 py-1 rounded-full uppercase tracking-wider">Vencendo</span>
                    <p className="text-xs text-warning font-medium mt-1">4 dias</p>
                  </div>
                </div>
                
                <div className="space-y-2 mb-6">
                  <div className="flex items-center text-xs text-muted">
                    <Building2 className="w-4 h-4 mr-2" />
                    Tech Solutions LTDA • Matriz
                  </div>
                  <div className="flex items-center text-xs text-muted">
                    <CalendarIcon className="w-4 h-4 mr-2" />
                    Vence em 05/02/2026
                  </div>
                  <div className="flex items-center text-xs text-muted">
                    <User className="w-4 h-4 mr-2" />
                    Responsável: João Silva
                  </div>
                </div>

                <div className="flex gap-3">
                  <button onClick={() => openDetalhesModal('Vigilância Sanitária')} className="flex-1 border border-card-border text-foreground text-sm font-medium py-2 rounded-lg hover:bg-slate-50 transition-colors">
                    Ver Detalhes
                  </button>
                  <button onClick={() => openRenovarModal('Vigilância Sanitária')} className="flex-1 bg-[#ff8a00] hover:bg-[#e67c00] text-white text-sm font-bold py-2 rounded-lg transition-colors">
                    Renovar
                  </button>
                </div>
              </div>

              {/* Attention Card 3 (Yellow) */}
              <div className="bg-card border border-card-border border-l-4 border-l-warning rounded-xl p-5 shadow-sm">
                <div className="flex justify-between items-start mb-4">
                  <div className="flex items-center gap-2">
                    <FileText className="w-5 h-5 text-[#475569]" />
                    <h3 className="font-bold text-foreground">Licença Ambiental</h3>
                  </div>
                  <div className="text-right">
                    <span className="bg-sidebar-bg text-white text-[10px] font-bold px-2 py-1 rounded-full uppercase tracking-wider">Vencendo</span>
                    <p className="text-xs text-warning font-medium mt-1">14 dias</p>
                  </div>
                </div>
                
                <div className="space-y-2 mb-6">
                  <div className="flex items-center text-xs text-muted">
                    <Building2 className="w-4 h-4 mr-2" />
                    Indústria ABC S.A. • Unidade Norte
                  </div>
                  <div className="flex items-center text-xs text-muted">
                    <CalendarIcon className="w-4 h-4 mr-2" />
                    Vence em 15/02/2026
                  </div>
                  <div className="flex items-center text-xs text-muted">
                    <User className="w-4 h-4 mr-2" />
                    Responsável: Carlos Mendes
                  </div>
                </div>

                <div className="flex gap-3">
                  <button onClick={() => openDetalhesModal('Licença Ambiental')} className="flex-1 border border-card-border text-foreground text-sm font-medium py-2 rounded-lg hover:bg-slate-50 transition-colors">
                    Ver Detalhes
                  </button>
                  <button onClick={() => openRenovarModal('Licença Ambiental')} className="flex-1 bg-[#ff8a00] hover:bg-[#e67c00] text-white text-sm font-bold py-2 rounded-lg transition-colors">
                    Renovar
                  </button>
                </div>
              </div>

            </div>
          </div>

          {/* Right Column (Upcoming Events) */}
          <div>
            <div className="bg-card border border-card-border rounded-2xl p-6 shadow-sm h-full">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-2">
                  <CalendarIcon className="w-5 h-5 text-[#475569]" />
                  <h2 className="text-lg font-bold text-foreground">Próximos Eventos</h2>
                </div>
                <Link href="/agenda" className="text-sm text-primary font-medium hover:underline flex items-center">
                  Ver Agenda &gt;
                </Link>
              </div>

              <div className="space-y-4">
                
                <div onClick={() => openEventoModal('Licença Bombeiro - Filial Centro')} className="flex items-center justify-between p-4 border border-card-border rounded-xl cursor-pointer hover:border-primary transition-colors group">
                  <div className="flex gap-3">
                    <div className="w-2 h-2 rounded-full bg-danger mt-1.5 shrink-0" />
                    <div>
                      <p className="text-sm font-semibold text-foreground group-hover:text-primary transition-colors">Licença Bombeiro - Filial Centro</p>
                      <p className="text-xs text-muted mt-1">Hoje • Vence hoje</p>
                    </div>
                  </div>
                  <AlertCircle className="w-4 h-4 text-danger shrink-0" />
                </div>

                <div onClick={() => openEventoModal('Vigilância Sanitária - Matriz')} className="flex items-center justify-between p-4 border border-card-border rounded-xl cursor-pointer hover:border-primary transition-colors group">
                  <div className="flex gap-3">
                    <div className="w-2 h-2 rounded-full bg-danger mt-1.5 shrink-0" />
                    <div>
                      <p className="text-sm font-semibold text-foreground group-hover:text-primary transition-colors">Vigilância Sanitária - Matriz</p>
                      <p className="text-xs text-muted mt-1">Amanhã • Renovar</p>
                    </div>
                  </div>
                  <AlertCircle className="w-4 h-4 text-danger shrink-0" />
                </div>

                <div onClick={() => openEventoModal('Licença Ambiental - Filial Norte')} className="flex items-center justify-between p-4 border border-card-border rounded-xl cursor-pointer hover:border-primary transition-colors group">
                  <div className="flex gap-3">
                    <div className="w-2 h-2 rounded-full bg-warning mt-1.5 shrink-0" />
                    <div>
                      <p className="text-sm font-semibold text-foreground group-hover:text-primary transition-colors">Licença Ambiental - Filial Norte</p>
                      <p className="text-xs text-muted mt-1">15 Fev • 5 dias</p>
                    </div>
                  </div>
                </div>

                <div onClick={() => openEventoModal('Reunião com equipe')} className="flex items-center justify-between p-4 border border-card-border rounded-xl cursor-pointer hover:border-primary transition-colors group">
                  <div className="flex gap-3">
                    <div className="w-2 h-2 rounded-full bg-success mt-1.5 shrink-0" />
                    <div>
                      <p className="text-sm font-semibold text-foreground group-hover:text-primary transition-colors">Reunião com equipe de compliance</p>
                      <p className="text-xs text-muted mt-1">16 Fev • 14:00</p>
                    </div>
                  </div>
                </div>

                <div onClick={() => openEventoModal('Vistoria Ambiental')} className="flex items-center justify-between p-4 border border-card-border rounded-xl cursor-pointer hover:border-primary transition-colors group">
                  <div className="flex gap-3">
                    <div className="w-2 h-2 rounded-full bg-warning mt-1.5 shrink-0" />
                    <div>
                      <p className="text-sm font-semibold text-foreground group-hover:text-primary transition-colors">Vistoria Ambiental</p>
                      <p className="text-xs text-muted mt-1">18 Fev • 09:00</p>
                    </div>
                  </div>
                </div>

              </div>
            </div>
          </div>

        </div>
      </div>

      {/* RENOVAR MODAL */}
      <Modal isOpen={activeModal === 'renovar'} onClose={() => setActiveModal(null)} title={`Renovar: ${modalData?.name}`}>
        <form onSubmit={(e) => { e.preventDefault(); setActiveModal(null); toast.success('Upload concluído! Status atualizado para "Em Análise".'); }} className="space-y-4">
          <div className="bg-slate-50 border border-slate-200 rounded-lg p-4 mb-4">
            <p className="text-sm text-foreground font-medium mb-2">Faça o upload do novo documento expedido pelo órgão responsável para atualizar a validade desta licença.</p>
          </div>
          <div>
            <label className="block text-sm font-medium text-foreground mb-1">Novo Documento (PDF/JPG)</label>
            <input required type="file" className="w-full px-3 py-2 bg-background border border-card-border rounded-lg text-sm focus:outline-none focus:border-primary" />
          </div>
          <div>
            <label className="block text-sm font-medium text-foreground mb-1">Nova Data de Vencimento</label>
            <input required type="date" className="w-full px-3 py-2 bg-background border border-card-border rounded-lg text-sm focus:outline-none focus:border-primary" />
          </div>
          <div className="flex justify-end gap-3 mt-6 border-t border-card-border pt-4">
            <button type="button" onClick={() => setActiveModal(null)} className="px-4 py-2 border border-card-border rounded-lg text-sm font-medium hover:bg-slate-50 transition-colors">
              Cancelar
            </button>
            <button type="submit" className="px-4 py-2 bg-[#ff8a00] hover:bg-[#e67c00] text-white rounded-lg text-sm font-bold flex items-center transition-colors">
              <Save className="w-4 h-4 mr-2" />
              Concluir Renovação
            </button>
          </div>
        </form>
      </Modal>

      {/* DETALHES MODAL */}
      <Modal isOpen={activeModal === 'detalhes'} onClose={() => setActiveModal(null)} title={`Detalhes: ${modalData?.name}`} size="lg">
        <div className="grid grid-cols-2 gap-8">
          <div className="space-y-4">
            <div>
              <h4 className="text-xs text-muted uppercase font-bold tracking-wider mb-1">Empresa Vinculada</h4>
              <p className="text-sm font-medium text-foreground bg-slate-50 p-3 rounded-lg border border-slate-200">Tech Solutions LTDA • Filial Centro</p>
            </div>
            <div>
              <h4 className="text-xs text-muted uppercase font-bold tracking-wider mb-1">Responsável</h4>
              <p className="text-sm font-medium text-foreground bg-slate-50 p-3 rounded-lg border border-slate-200">Maria Santos (maria.santos@tech.com)</p>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <h4 className="text-xs text-muted uppercase font-bold tracking-wider mb-1">Data de Emissão</h4>
                <p className="text-sm font-medium text-foreground bg-slate-50 p-3 rounded-lg border border-slate-200">01/02/2025</p>
              </div>
              <div>
                <h4 className="text-xs text-muted uppercase font-bold tracking-wider mb-1">Vencimento</h4>
                <p className="text-sm font-medium text-danger bg-danger/10 p-3 rounded-lg border border-danger/20">01/02/2026 (Hoje)</p>
              </div>
            </div>
          </div>
          <div className="bg-slate-900 rounded-xl flex items-center justify-center border border-slate-700 min-h-[300px]">
             <div className="text-center">
                <FileText className="w-12 h-12 text-slate-500 mx-auto mb-3" />
                <p className="text-slate-300 text-sm font-medium">Visualização do PDF Indisponível</p>
                <p className="text-slate-500 text-xs mt-1">Mockup de demonstração</p>
             </div>
          </div>
        </div>
      </Modal>

      {/* EVENTO MODAL */}
      <Modal isOpen={activeModal === 'evento'} onClose={() => setActiveModal(null)} title="Detalhes do Evento da Agenda">
        <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl mb-6">
           <h3 className="text-xl font-bold text-foreground mb-2">{modalData?.name}</h3>
           <p className="text-sm text-muted">Este é um evento que requer a sua atenção imediata na prefeitura local.</p>
        </div>
        <div className="flex gap-4 justify-end border-t border-card-border pt-4">
           <button onClick={() => setActiveModal(null)} className="px-4 py-2 border border-card-border text-foreground rounded-lg text-sm font-bold">Fechar</button>
           <button onClick={() => { setActiveModal(null); toast.success('Evento marcado como concluído!'); }} className="px-4 py-2 bg-success hover:bg-green-600 text-white rounded-lg text-sm font-bold flex items-center transition-colors">
              <CheckCircle className="w-4 h-4 mr-2" />
              Marcar como Resolvido
            </button>
        </div>
      </Modal>

    </>
  );
}
