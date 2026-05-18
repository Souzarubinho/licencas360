'use client';

import { useState } from 'react';
import { Building2, Search, Plus, MapPin, MoreVertical, ChevronRight, FileText } from 'lucide-react';
import { toast } from 'sonner';
import { Modal } from '@/components/Modal';

export default function EmpresasPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedEmpresa, setSelectedEmpresa] = useState<any>(null);

  const empresas = [
    { name: 'Tech Solutions LTDA', filiais: 3, cnpj: '12.345.678/0001-90', city: 'São Paulo, SP', badges: [ { label: '3 Ativas', color: 'bg-blue-600' }, { label: '1 Vencendo', color: 'bg-blue-600' }, { label: '1 Vencidas', color: 'bg-blue-600' } ] },
    { name: 'Indústria ABC S.A.', filiais: 2, cnpj: '98.765.432/0001-10', city: 'Rio de Janeiro, RJ', badges: [ { label: '1 Ativas', color: 'bg-blue-600' }, { label: '1 Vencendo', color: 'bg-blue-600' }, { label: '1 Vencidas', color: 'bg-blue-600' } ] },
    { name: 'Bar Rubinho', filiais: 2, cnpj: '45.678.901/0001-23', city: 'Belo Horizonte, MG', badges: [ { label: '3 Ativas', color: 'bg-blue-600' }, { label: '1 Vencendo', color: 'bg-blue-600' } ] },
    { name: 'Construtora Delta', filiais: 1, cnpj: '11.222.333/0001-44', city: 'Curitiba, PR', badges: [ { label: '1 Ativas', color: 'bg-blue-600' }, { label: '1 Vencidas', color: 'bg-blue-600' } ] },
  ];

  const filteredEmpresas = empresas.filter(emp => emp.name.toLowerCase().includes(searchTerm.toLowerCase()));

  return (
    <>
      <div className="max-w-[1400px] mx-auto pb-12">
        
        {/* Top Bar */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex gap-4 flex-1 max-w-2xl">
            <div className="relative flex-1">
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-muted" />
              <input 
                type="text" 
                placeholder="Buscar empresa ou filial..." 
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-9 pr-4 py-2.5 bg-card border border-card-border rounded-xl text-sm focus:outline-none focus:border-primary transition-colors"
              />
            </div>
            <select onChange={(e) => toast.info(`Filtro alterado para: ${e.target.value}`)} className="px-4 py-2.5 bg-card border border-card-border rounded-xl text-sm text-foreground focus:outline-none focus:border-primary min-w-[150px]">
              <option>Todos</option>
              <option>Matriz</option>
              <option>Filiais</option>
            </select>
          </div>
          {/* Note: The "Nova Empresa" button is actually in the TopHeader component in this app architecture, but if it's here, we'd wire it too. It's hidden here to avoid duplication. */}
        </div>

        {/* Stat Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-card border border-card-border rounded-2xl p-6 flex items-center shadow-sm">
            <div className="w-12 h-12 rounded-xl bg-blue-500 flex items-center justify-center text-white shrink-0 mr-4">
              <Building2 className="w-6 h-6" />
            </div>
            <div>
              <p className="text-2xl font-bold text-foreground">4</p>
              <p className="text-sm text-muted">Empresas</p>
            </div>
          </div>
          
          <div className="bg-card border border-card-border rounded-2xl p-6 flex items-center shadow-sm">
            <div className="w-12 h-12 rounded-xl bg-[#00c4cc] flex items-center justify-center text-white shrink-0 mr-4">
              <MapPin className="w-6 h-6" />
            </div>
            <div>
              <p className="text-2xl font-bold text-foreground">8</p>
              <p className="text-sm text-muted">Filiais</p>
            </div>
          </div>

          <div className="bg-card border border-card-border rounded-2xl p-6 flex items-center shadow-sm">
            <div className="w-12 h-12 rounded-xl bg-success flex items-center justify-center text-white shrink-0 mr-4">
              <Building2 className="w-6 h-6" />
            </div>
            <div>
              <p className="text-2xl font-bold text-foreground">14</p>
              <p className="text-sm text-muted">Total Licenças</p>
            </div>
          </div>

          <div className="bg-card border border-card-border rounded-2xl p-6 flex items-center shadow-sm">
            <div className="w-12 h-12 rounded-xl bg-warning flex items-center justify-center text-white shrink-0 mr-4">
              <Building2 className="w-6 h-6" />
            </div>
            <div>
              <p className="text-2xl font-bold text-foreground">6</p>
              <p className="text-sm text-muted">Com Pendências</p>
            </div>
          </div>
        </div>

        {/* List */}
        <div className="space-y-4">
          {filteredEmpresas.map((empresa, i) => (
            <div key={i} onClick={() => setSelectedEmpresa(empresa)} className="bg-card border border-card-border rounded-xl p-5 flex items-center shadow-sm hover:border-primary transition-colors cursor-pointer group">
              <div className="w-10 h-10 rounded-lg bg-blue-500 flex items-center justify-center text-white shrink-0 mr-4">
                <Building2 className="w-5 h-5" />
              </div>
              
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-1">
                  <h3 className="font-bold text-foreground text-lg">{empresa.name}</h3>
                  <span className="bg-slate-100 text-slate-600 text-[10px] font-bold px-2 py-0.5 rounded-full border border-slate-200">
                    {empresa.filiais} filiais
                  </span>
                </div>
                <div className="flex items-center gap-4 text-sm text-muted">
                  <span>{empresa.cnpj}</span>
                  <div className="flex items-center gap-1">
                    <MapPin className="w-4 h-4" />
                    {empresa.city}
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2 mr-6">
                {empresa.badges.map((badge, j) => (
                  <span key={j} className={`${badge.color} text-white text-[10px] font-bold px-3 py-1.5 rounded-full shadow-sm`}>
                    {badge.label}
                  </span>
                ))}
              </div>

              <button className="p-2 text-muted hover:text-foreground" onClick={(e) => { e.stopPropagation(); toast('Opções da empresa selecionada'); }}>
                <MoreVertical className="w-5 h-5" />
              </button>
              <ChevronRight className="w-5 h-5 text-muted ml-2 group-hover:text-primary transition-colors" />
            </div>
          ))}
          {filteredEmpresas.length === 0 && (
            <div className="text-center py-10 text-muted">Nenhuma empresa encontrada com esse nome.</div>
          )}
        </div>
      </div>

      <Modal isOpen={selectedEmpresa !== null} onClose={() => setSelectedEmpresa(null)} title={`Dashboard da Empresa`} size="lg">
         {selectedEmpresa && (
           <div>
             <div className="flex items-center gap-4 mb-6 pb-6 border-b border-card-border">
               <div className="w-16 h-16 rounded-xl bg-[#1e40af] text-white flex items-center justify-center">
                 <Building2 className="w-8 h-8" />
               </div>
               <div>
                 <h2 className="text-2xl font-bold text-foreground">{selectedEmpresa.name}</h2>
                 <p className="text-muted">{selectedEmpresa.cnpj} • {selectedEmpresa.city}</p>
               </div>
             </div>
             
             <h3 className="font-bold text-foreground mb-4">Resumo Operacional</h3>
             <div className="grid grid-cols-3 gap-4 mb-6">
                <div className="bg-slate-50 border border-slate-200 p-4 rounded-xl text-center">
                  <p className="text-3xl font-bold text-[#1e40af] mb-1">{selectedEmpresa.filiais}</p>
                  <p className="text-xs text-muted uppercase font-bold">Filiais</p>
                </div>
                <div className="bg-slate-50 border border-slate-200 p-4 rounded-xl text-center">
                  <p className="text-3xl font-bold text-success mb-1">12</p>
                  <p className="text-xs text-muted uppercase font-bold">Licenças Ativas</p>
                </div>
                <div className="bg-slate-50 border border-slate-200 p-4 rounded-xl text-center">
                  <p className="text-3xl font-bold text-warning mb-1">2</p>
                  <p className="text-xs text-muted uppercase font-bold">Pendências</p>
                </div>
             </div>

             <div className="flex justify-end pt-4 border-t border-card-border mt-4">
                <button onClick={() => { setSelectedEmpresa(null); window.location.href = '/licencas'; }} className="bg-primary text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-primary-hover">
                  Ver Todas as Licenças
                </button>
             </div>
           </div>
         )}
      </Modal>
    </>
  );
}
