'use client';

import { useState } from 'react';
import { Search, Filter, Plus, FileText, Calendar as CalendarIcon, MapPin, MoreVertical, LayoutGrid, List as ListIcon, CheckCircle, Clock, AlertTriangle, Building2, User, Save } from 'lucide-react';
import { toast } from 'sonner';
import { Modal } from '@/components/Modal';

export default function LicencasPage() {
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [activeTab, setActiveTab] = useState('todas');
  const [searchTerm, setSearchTerm] = useState('');
  
  const [activeModal, setActiveModal] = useState<'renovar' | 'detalhes' | null>(null);
  const [modalData, setModalData] = useState<any>(null);
  const [openDropdownId, setOpenDropdownId] = useState<number | null>(null);

  const [licencas, setLicencas] = useState([
    { id: 1, name: 'Corpo de Bombeiros', status: 'Vencida', date: '01/02/2026', company: 'Tech Solutions LTDA', filial: 'Centro', type: 'Segurança' },
    { id: 2, name: 'Vigilância Sanitária', status: 'Vencendo', date: '05/02/2026', company: 'Tech Solutions LTDA', filial: 'Matriz', type: 'Saúde' },
    { id: 3, name: 'Alvará de Funcionamento', status: 'Ativa', date: '15/12/2026', company: 'Indústria ABC', filial: 'Matriz', type: 'Geral' },
    { id: 4, name: 'Licença Ambiental', status: 'Ativa', date: '20/10/2026', company: 'Indústria ABC', filial: 'Norte', type: 'Ambiental' },
    { id: 5, name: 'Alvará de Funcionamento', status: 'Ativa', date: '10/08/2026', company: 'Bar Rubinho', filial: 'Matriz', type: 'Geral' },
    { id: 6, name: 'Vigilância Sanitária', status: 'Ativa', date: '12/09/2026', company: 'Bar Rubinho', filial: 'Matriz', type: 'Saúde' },
    { id: 7, name: 'Corpo de Bombeiros', status: 'Vencendo', date: '18/02/2026', company: 'Bar Rubinho', filial: 'Filial 1', type: 'Segurança' },
    { id: 8, name: 'Licença CETESB', status: 'Vencida', date: '10/01/2026', company: 'Construtora Delta', filial: 'Matriz', type: 'Ambiental' },
  ]);

  const filteredLicencas = licencas.filter(licenca => {
    const matchesSearch = licenca.name.toLowerCase().includes(searchTerm.toLowerCase()) || licenca.company.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesTab = activeTab === 'todas' ? true : licenca.status.toLowerCase() === activeTab;
    return matchesSearch && matchesTab;
  });

  const getStatusColor = (status: string) => {
    if (status === 'Ativa') return 'bg-success text-white';
    if (status === 'Vencendo') return 'bg-warning text-white';
    return 'bg-danger text-white';
  };

  const getStatusIcon = (status: string) => {
    if (status === 'Ativa') return <CheckCircle className="w-5 h-5 text-success" />;
    if (status === 'Vencendo') return <Clock className="w-5 h-5 text-warning" />;
    return <AlertTriangle className="w-5 h-5 text-danger" />;
  };

  return (
    <>
      <div className="max-w-[1400px] mx-auto pb-12">
        
        {/* Top Controls */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
          
          <div className="flex bg-card border border-card-border rounded-xl p-1 shadow-sm">
            {[
              { id: 'todas', label: 'Todas' },
              { id: 'ativa', label: 'Ativas' },
              { id: 'vencendo', label: 'Vencendo' },
              { id: 'vencida', label: 'Vencidas' }
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-4 py-2 text-sm font-medium rounded-lg transition-colors ${
                  activeTab === tab.id ? 'bg-primary text-white shadow' : 'text-muted hover:text-foreground hover:bg-slate-50'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <div className="relative">
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-muted" />
              <input 
                type="text" 
                placeholder="Buscar licenças..." 
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full md:w-64 pl-9 pr-4 py-2.5 bg-card border border-card-border rounded-xl text-sm focus:outline-none focus:border-primary transition-colors"
              />
            </div>
            
            <button className="p-2.5 bg-card border border-card-border rounded-xl text-muted hover:text-foreground hover:border-primary transition-colors">
              <Filter className="w-5 h-5" />
            </button>

            <div className="flex bg-card border border-card-border rounded-xl p-1">
              <button onClick={() => setViewMode('grid')} className={`p-1.5 rounded-lg ${viewMode === 'grid' ? 'bg-slate-100 text-primary' : 'text-muted'}`}>
                <LayoutGrid className="w-4 h-4" />
              </button>
              <button onClick={() => setViewMode('list')} className={`p-1.5 rounded-lg ${viewMode === 'list' ? 'bg-slate-100 text-primary' : 'text-muted'}`}>
                <ListIcon className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Content */}
        {viewMode === 'grid' ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredLicencas.map(licenca => (
              <div key={licenca.id} className="bg-card border border-card-border rounded-xl p-5 shadow-sm hover:border-primary transition-colors flex flex-col group">
                <div className="flex justify-between items-start mb-4">
                  <div className="flex items-center gap-2 flex-1 min-w-0 mr-2">
                    {getStatusIcon(licenca.status)}
                    <h3 className="font-bold text-foreground line-clamp-1">{licenca.name}</h3>
                  </div>
                  <div className="relative">
                    <button 
                      onClick={(e) => {
                        e.stopPropagation();
                        setOpenDropdownId(openDropdownId === licenca.id ? null : licenca.id);
                      }}
                      className="p-1 text-muted hover:text-foreground rounded-lg hover:bg-slate-100 transition-colors"
                    >
                      <MoreVertical className="w-4 h-4" />
                    </button>
                    {openDropdownId === licenca.id && (
                      <>
                        <div 
                          className="fixed inset-0 z-10" 
                          onClick={(e) => {
                            e.stopPropagation();
                            setOpenDropdownId(null);
                          }}
                        />
                        <div className="absolute right-0 mt-1 w-40 bg-card border border-card-border rounded-xl shadow-lg py-1.5 z-20 animate-in fade-in slide-in-from-top-2 duration-150 text-left">
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              setModalData(licenca);
                              setActiveModal('detalhes');
                              setOpenDropdownId(null);
                            }}
                            className="w-full text-left px-4 py-2 text-xs font-medium text-foreground hover:bg-slate-50 transition-colors"
                          >
                            Ver Detalhes
                          </button>
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              setModalData(licenca);
                              setActiveModal('renovar');
                              setOpenDropdownId(null);
                            }}
                            className="w-full text-left px-4 py-2 text-xs font-medium text-foreground hover:bg-slate-50 transition-colors"
                          >
                            Renovar Licença
                          </button>
                          <div className="border-t border-card-border my-1" />
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              setLicencas(licencas.filter(item => item.id !== licenca.id));
                              toast.success(`Licença "${licenca.name}" excluída com sucesso!`);
                              setOpenDropdownId(null);
                            }}
                            className="w-full text-left px-4 py-2 text-xs font-bold text-danger hover:bg-danger/5 transition-colors"
                          >
                            Excluir Licença
                          </button>
                        </div>
                      </>
                    )}
                  </div>
                </div>

                <div className="space-y-2 mb-6 flex-1">
                  <div className="flex items-center text-xs text-muted">
                    <Building2 className="w-4 h-4 mr-2 shrink-0" />
                    <span className="line-clamp-1">{licenca.company} • {licenca.filial}</span>
                  </div>
                  <div className="flex items-center text-xs text-muted">
                    <CalendarIcon className="w-4 h-4 mr-2 shrink-0" />
                    Vence em {licenca.date}
                  </div>
                </div>

                <div className="flex items-center justify-between mt-auto pt-4 border-t border-card-border">
                  <span className={`text-[10px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wider ${getStatusColor(licenca.status)}`}>
                    {licenca.status}
                  </span>
                  <div className="flex gap-2">
                     <button onClick={() => { setModalData(licenca); setActiveModal('detalhes'); }} className="text-xs font-medium text-foreground border border-card-border px-3 py-1.5 rounded-lg hover:bg-slate-50">Detalhes</button>
                     {licenca.status !== 'Ativa' && (
                       <button onClick={() => { setModalData(licenca); setActiveModal('renovar'); }} className="text-xs font-bold text-white bg-[#ff8a00] hover:bg-[#e67c00] px-3 py-1.5 rounded-lg">Renovar</button>
                     )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="bg-card border border-card-border rounded-xl shadow-sm overflow-hidden">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-card-border bg-slate-50/50">
                  <th className="p-4 text-xs font-bold text-muted uppercase tracking-wider">Licença</th>
                  <th className="p-4 text-xs font-bold text-muted uppercase tracking-wider">Empresa/Filial</th>
                  <th className="p-4 text-xs font-bold text-muted uppercase tracking-wider">Vencimento</th>
                  <th className="p-4 text-xs font-bold text-muted uppercase tracking-wider">Status</th>
                  <th className="p-4 text-xs font-bold text-muted uppercase tracking-wider text-right">Ações</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-card-border">
                {filteredLicencas.map(licenca => (
                  <tr key={licenca.id} className="hover:bg-slate-50 transition-colors group">
                    <td className="p-4">
                      <div className="flex items-center gap-3">
                        <FileText className="w-5 h-5 text-slate-400" />
                        <span className="font-bold text-foreground">{licenca.name}</span>
                      </div>
                    </td>
                    <td className="p-4 text-sm text-muted">
                      {licenca.company} • {licenca.filial}
                    </td>
                    <td className="p-4 text-sm font-medium text-foreground">
                      {licenca.date}
                    </td>
                    <td className="p-4">
                      <span className={`text-[10px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wider ${getStatusColor(licenca.status)}`}>
                        {licenca.status}
                      </span>
                    </td>
                    <td className="p-4 text-right">
                      <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                         <button onClick={() => { setModalData(licenca); setActiveModal('detalhes'); }} className="text-xs font-medium text-foreground border border-card-border px-3 py-1.5 rounded-lg hover:bg-slate-100">Detalhes</button>
                         {licenca.status !== 'Ativa' && (
                           <button onClick={() => { setModalData(licenca); setActiveModal('renovar'); }} className="text-xs font-bold text-white bg-[#ff8a00] hover:bg-[#e67c00] px-3 py-1.5 rounded-lg">Renovar</button>
                         )}
                         <div className="relative inline-block text-left">
                           <button 
                             onClick={(e) => {
                               e.stopPropagation();
                               setOpenDropdownId(openDropdownId === licenca.id ? null : licenca.id);
                             }}
                             className="p-1 text-muted hover:text-foreground rounded-lg hover:bg-slate-100 transition-colors"
                           >
                             <MoreVertical className="w-4 h-4" />
                           </button>
                           {openDropdownId === licenca.id && (
                             <>
                               <div 
                                 className="fixed inset-0 z-10" 
                                 onClick={(e) => {
                                   e.stopPropagation();
                                   setOpenDropdownId(null);
                                 }}
                               />
                               <div className="absolute right-0 mt-1 w-40 bg-card border border-card-border rounded-xl shadow-lg py-1.5 z-20 animate-in fade-in slide-in-from-top-2 duration-150 text-left">
                                 <button
                                   type="button"
                                   onClick={(e) => {
                                     e.stopPropagation();
                                     setModalData(licenca);
                                     setActiveModal('detalhes');
                                     setOpenDropdownId(null);
                                   }}
                                   className="w-full text-left px-4 py-2 text-xs font-medium text-foreground hover:bg-slate-50 transition-colors"
                                 >
                                   Ver Detalhes
                                 </button>
                                 <button
                                   type="button"
                                   onClick={(e) => {
                                     e.stopPropagation();
                                     setModalData(licenca);
                                     setActiveModal('renovar');
                                     setOpenDropdownId(null);
                                   }}
                                   className="w-full text-left px-4 py-2 text-xs font-medium text-foreground hover:bg-slate-50 transition-colors"
                                 >
                                   Renovar Licença
                                 </button>
                                 <div className="border-t border-card-border my-1" />
                                 <button
                                   type="button"
                                   onClick={(e) => {
                                     e.stopPropagation();
                                     setLicencas(licencas.filter(item => item.id !== licenca.id));
                                     toast.success(`Licença "${licenca.name}" excluída com sucesso!`);
                                     setOpenDropdownId(null);
                                   }}
                                   className="w-full text-left px-4 py-2 text-xs font-bold text-danger hover:bg-danger/5 transition-colors"
                                 >
                                   Excluir Licença
                                 </button>
                               </div>
                             </>
                           )}
                         </div>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {filteredLicencas.length === 0 && (
          <div className="text-center py-12 bg-card border border-card-border rounded-xl mt-6">
            <FileText className="w-12 h-12 text-muted mx-auto mb-3 opacity-50" />
            <p className="text-foreground font-medium">Nenhuma licença encontrada.</p>
            <button onClick={() => setSearchTerm('')} className="mt-2 text-sm text-primary hover:underline">Limpar filtros</button>
          </div>
        )}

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
              <p className="text-sm font-medium text-foreground bg-slate-50 p-3 rounded-lg border border-slate-200">{modalData?.company} • {modalData?.filial}</p>
            </div>
            <div>
              <h4 className="text-xs text-muted uppercase font-bold tracking-wider mb-1">Status Atual</h4>
              <p className="text-sm font-medium text-foreground bg-slate-50 p-3 rounded-lg border border-slate-200">{modalData?.status}</p>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <h4 className="text-xs text-muted uppercase font-bold tracking-wider mb-1">Categoria</h4>
                <p className="text-sm font-medium text-foreground bg-slate-50 p-3 rounded-lg border border-slate-200">{modalData?.type}</p>
              </div>
              <div>
                <h4 className="text-xs text-muted uppercase font-bold tracking-wider mb-1">Vencimento</h4>
                <p className={`text-sm font-medium p-3 rounded-lg border ${modalData?.status === 'Ativa' ? 'text-foreground bg-slate-50 border-slate-200' : 'text-danger bg-danger/10 border-danger/20'}`}>
                  {modalData?.date}
                </p>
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

    </>
  );
}
