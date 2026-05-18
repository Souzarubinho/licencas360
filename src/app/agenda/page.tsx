'use client';

import { useState } from 'react';
import { ChevronLeft, ChevronRight, Plus, Calendar as CalendarIcon, Clock, MapPin, AlignLeft } from 'lucide-react';
import { toast } from 'sonner';
import { Modal } from '@/components/Modal';

export default function AgendaPage() {
  const [currentMonth, setCurrentMonth] = useState('Fevereiro De 2026');
  const [selectedDate, setSelectedDate] = useState<number | null>(null);
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [createEventDate, setCreateEventDate] = useState<number>(1);

  const [events, setEvents] = useState<Record<number, any[]>>({
    1: [ { title: 'Licença Bombeiro - Filial Centro', time: '08:00 - 18:00', type: 'Vencimento', color: 'danger', desc: 'A licença atual expira hoje. A vistoria já foi agendada.' } ],
    5: [ { title: 'Vigilância Sanitária - Matriz', time: '14:00', type: 'Renovação', color: 'danger', desc: 'Último dia para submeter a papelada na prefeitura.' } ],
    10: [ { title: 'Reunião Compliance', time: '10:00 - 11:30', type: 'Reunião', color: 'success', desc: 'Alinhamento geral com a equipe jurídica externa.' } ],
    15: [ { title: 'Licença Ambiental - Norte', time: 'O dia todo', type: 'Aviso', color: 'warning', desc: 'Faltam 15 dias para o vencimento.' } ],
    18: [ { title: 'Vistoria Bombeiro', time: '09:00 - 12:00', type: 'Vistoria', color: 'warning', desc: 'Acompanhar o sargento no galpão principal.' } ],
    20: [ { title: 'Renovação Alvará', time: '15:00', type: 'Conclusão', color: 'success', desc: 'Pegar a via original do alvará no Poupatempo.' } ],
    25: [ { title: 'Entrega documentação', time: '17:00', type: 'Prazo', color: 'danger', desc: 'Prazo fatal para entrega das cópias autenticadas.' } ],
  });
  
  const days = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'];
  const dates = Array.from({length: 28}, (_, i) => i + 1);

  const prevMonth = () => {
    setCurrentMonth('Janeiro De 2026');
  };

  const nextMonth = () => {
    setCurrentMonth('Março De 2026');
  };

  const openDayModal = (date: number) => {
    setSelectedDate(date);
  };

  const getEventsForDay = (day: number) => {
    return events[day] || [];
  };

  return (
    <>
      <div className="max-w-[1400px] mx-auto h-[calc(100vh-8rem)] flex flex-col pb-6">
        
        {/* Top Bar */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-4">
            <button onClick={prevMonth} className="p-2 bg-card border border-card-border rounded-lg hover:bg-slate-50 transition-colors">
              <ChevronLeft className="w-5 h-5 text-muted" />
            </button>
            <h2 className="text-xl font-bold text-foreground min-w-[200px] text-center">{currentMonth}</h2>
            <button onClick={nextMonth} className="p-2 bg-card border border-card-border rounded-lg hover:bg-slate-50 transition-colors">
              <ChevronRight className="w-5 h-5 text-muted" />
            </button>
          </div>
          
          <div className="flex items-center gap-4">
            <select onChange={(e) => toast.info(`Filtrando agenda por: ${e.target.value}`)} className="px-4 py-2.5 bg-card border border-card-border rounded-xl text-sm text-foreground focus:outline-none focus:border-primary min-w-[150px]">
              <option>Todos Eventos</option>
              <option>Somente Renovações</option>
              <option>Vistorias</option>
            </select>
            <button onClick={() => { setCreateEventDate(1); setIsCreateModalOpen(true); }} className="flex items-center bg-primary hover:bg-primary-hover text-white font-medium py-2.5 px-5 rounded-xl transition-colors shadow-sm">
              <Plus className="w-4 h-4 mr-2" />
              Novo Evento
            </button>
          </div>
        </div>

        {/* Legend */}
        <div className="flex items-center gap-6 mb-6 px-2">
          <div className="flex items-center text-sm text-foreground font-medium"><div className="w-3 h-3 rounded-full bg-danger mr-2"></div> Alta Prioridade</div>
          <div className="flex items-center text-sm text-foreground font-medium"><div className="w-3 h-3 rounded-full bg-warning mr-2"></div> Média Prioridade</div>
          <div className="flex items-center text-sm text-foreground font-medium"><div className="w-3 h-3 rounded-full bg-success mr-2"></div> Baixa Prioridade</div>
        </div>

        {/* Calendar Grid */}
        <div className="bg-card border border-card-border rounded-xl shadow-sm flex-1 flex flex-col overflow-hidden">
          
          {/* Days Header */}
          <div className="grid grid-cols-7 border-b border-card-border">
            {days.map(day => (
              <div key={day} className="py-4 text-center text-sm font-semibold text-muted">
                {day}
              </div>
            ))}
          </div>

          {/* Dates Grid */}
          <div className="grid grid-cols-7 flex-1 overflow-y-auto">
            {dates.map((date, i) => {
              const dayEvents = getEventsForDay(date);
              
              return (
                <div key={i} onClick={() => openDayModal(date)} className="min-h-[120px] border-r border-b border-card-border p-2 hover:bg-slate-50/50 transition-colors cursor-pointer group">
                  <div className={`w-8 h-8 flex items-center justify-center rounded-full text-sm font-bold mb-2 ${date === 1 ? 'bg-[#1e40af] text-white' : 'text-foreground group-hover:bg-slate-200 transition-colors'}`}>
                    {date}
                  </div>
                  
                  <div className="space-y-1">
                    {dayEvents.map((evt, idx) => (
                      <div key={idx} className="flex items-center px-2 py-1 bg-slate-100 rounded text-[11px] font-medium text-slate-700 truncate">
                        <div className={`w-1.5 h-1.5 rounded-full bg-${evt.color} mr-1.5 shrink-0`}></div>
                        {evt.title}
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

      </div>

      {/* Real Modal for the Day's Agenda */}
      <Modal 
        isOpen={selectedDate !== null} 
        onClose={() => setSelectedDate(null)} 
        title={`Agenda de ${selectedDate} de ${currentMonth.split(' ')[0]}`}
      >
        {selectedDate && getEventsForDay(selectedDate).length > 0 ? (
          <div className="space-y-4">
            <div className="space-y-4 max-h-[400px] overflow-y-auto pr-1">
              {getEventsForDay(selectedDate).map((evt, i) => (
                <div key={i} className={`p-4 border-l-4 border-l-${evt.color} bg-slate-50 rounded-r-xl border border-y-card-border border-r-card-border`}>
                  <div className="flex justify-between items-start mb-2">
                    <h4 className="font-bold text-lg text-foreground">{evt.title}</h4>
                    <span className={`px-2 py-1 bg-${evt.color}/10 text-${evt.color} text-[10px] font-bold uppercase rounded-full`}>{evt.type}</span>
                  </div>
                  
                  <div className="space-y-2 mb-3">
                    <div className="flex items-center text-sm text-muted">
                      <Clock className="w-4 h-4 mr-2" />
                      {evt.time}
                    </div>
                  </div>

                  <div className="flex items-start text-sm text-muted bg-white p-3 rounded-lg border border-slate-200">
                    <AlignLeft className="w-4 h-4 mr-2 mt-0.5 shrink-0" />
                    <p>{evt.desc}</p>
                  </div>
                </div>
              ))}
            </div>
            
            <div className="border-t border-card-border pt-4 mt-6 flex justify-end">
              <button 
                onClick={() => { 
                  setCreateEventDate(selectedDate); 
                  setSelectedDate(null); 
                  setIsCreateModalOpen(true); 
                }} 
                className="bg-primary text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-primary-hover transition-colors"
              >
                Adicionar Outro Evento
              </button>
            </div>
          </div>
        ) : (
          <div className="py-12 text-center text-muted flex flex-col items-center">
            <CalendarIcon className="w-12 h-12 mb-3 text-slate-300" />
            <p className="font-medium text-foreground">Nenhum evento agendado para este dia.</p>
            <p className="text-sm">Clique no botão abaixo para criar um.</p>
            <button 
              onClick={() => { 
                if (selectedDate) {
                  setCreateEventDate(selectedDate);
                }
                setSelectedDate(null); 
                setIsCreateModalOpen(true); 
              }} 
              className="mt-4 bg-primary text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-primary-hover transition-colors"
            >
              Criar Evento
            </button>
          </div>
        )}
      </Modal>

      {/* Modal for Creating New Event */}
      <Modal 
        isOpen={isCreateModalOpen} 
        onClose={() => setIsCreateModalOpen(false)} 
        title="Criar Novo Evento"
      >
        <form 
          onSubmit={(e) => {
            e.preventDefault();
            const form = e.currentTarget;
            const title = (form.elements.namedItem('title') as HTMLInputElement).value;
            const day = parseInt((form.elements.namedItem('day') as HTMLInputElement).value);
            const time = (form.elements.namedItem('time') as HTMLInputElement).value;
            const priority = (form.elements.namedItem('priority') as HTMLSelectElement).value;
            const type = (form.elements.namedItem('type') as HTMLSelectElement).value;
            const desc = (form.elements.namedItem('desc') as HTMLTextAreaElement).value;

            let color = 'success';
            if (priority === 'Alta') color = 'danger';
            if (priority === 'Média') color = 'warning';

            const newEvent = { title, time, type, color, desc };
            
            setEvents(prev => ({
              ...prev,
              [day]: [...(prev[day] || []), newEvent]
            }));

            setIsCreateModalOpen(false);
            toast.success('Evento criado com sucesso e adicionado à grade!');
          }}
          className="space-y-4"
        >
          <div>
            <label className="block text-sm font-medium text-foreground mb-1">Título do Evento</label>
            <input required name="title" type="text" placeholder="Ex: Vistoria do Corpo de Bombeiros" className="w-full px-3 py-2 bg-background border border-card-border rounded-lg text-sm focus:outline-none focus:border-primary" />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-foreground mb-1">Dia de {currentMonth.split(' ')[0]}</label>
              <input required name="day" type="number" min="1" max="28" defaultValue={createEventDate} className="w-full px-3 py-2 bg-background border border-card-border rounded-lg text-sm focus:outline-none focus:border-primary" />
            </div>
            <div>
              <label className="block text-sm font-medium text-foreground mb-1">Horário / Duração</label>
              <input required name="time" type="text" placeholder="Ex: 14:00 ou O dia todo" className="w-full px-3 py-2 bg-background border border-card-border rounded-lg text-sm focus:outline-none focus:border-primary" />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-foreground mb-1">Prioridade</label>
              <select name="priority" className="w-full px-3 py-2 bg-background border border-card-border rounded-lg text-sm focus:outline-none focus:border-primary">
                <option value="Alta">Alta Prioridade</option>
                <option value="Média">Média Prioridade</option>
                <option value="Baixa">Baixa Prioridade</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-foreground mb-1">Tipo de Evento</label>
              <select name="type" className="w-full px-3 py-2 bg-background border border-card-border rounded-lg text-sm focus:outline-none focus:border-primary">
                <option value="Vistoria">Vistoria</option>
                <option value="Vencimento">Vencimento</option>
                <option value="Renovação">Renovação</option>
                <option value="Prazo">Prazo</option>
                <option value="Reunião">Reunião</option>
                <option value="Aviso">Aviso</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-foreground mb-1">Descrição</label>
            <textarea name="desc" rows={3} placeholder="Instruções e detalhes adicionais..." className="w-full px-3 py-2 bg-background border border-card-border rounded-lg text-sm focus:outline-none focus:border-primary resize-none"></textarea>
          </div>

          <div className="border-t border-card-border pt-4 mt-6 flex justify-end gap-3">
            <button type="button" onClick={() => setIsCreateModalOpen(false)} className="px-4 py-2 border border-card-border rounded-lg text-sm font-medium hover:bg-slate-50 transition-colors">
              Cancelar
            </button>
            <button type="submit" className="px-4 py-2 bg-primary text-white rounded-lg text-sm font-medium hover:bg-primary-hover transition-colors">
              Salvar Evento
            </button>
          </div>
        </form>
      </Modal>
    </>
  );
}
