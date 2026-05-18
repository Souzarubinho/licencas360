'use client';

import { useState } from 'react';
import { Search, Bell, Plus, Save } from 'lucide-react';
import { usePathname } from 'next/navigation';
import Link from 'next/link';
import { toast } from 'sonner';
import { Modal } from './Modal';

export function TopHeader() {
  const pathname = usePathname();
  const [isModalOpen, setIsModalOpen] = useState(false);
  
  const getHeaderInfo = () => {
    switch(pathname) {
      case '/': return { title: 'Dashboard', subtitle: 'Visão geral das suas licenças e empresas', btnText: 'Nova Licença' };
      case '/empresas': return { title: 'Empresas', subtitle: 'Gerencie suas empresas e filiais', btnText: 'Nova Empresa' };
      case '/licencas': return { title: 'Licenças', subtitle: 'Gerencie todas as licenças das suas empresas', btnText: 'Nova Licença' };
      case '/equipes': return { title: 'Equipes', subtitle: 'Gerencie colaboradores e responsabilidades', btnText: 'Novo Colaborador' };
      case '/agenda': return { title: 'Agenda', subtitle: 'Acompanhe todos os prazos e compromissos', btnText: 'Novo Evento' };
      case '/documentos': return { title: 'Documentos', subtitle: 'Armazenamento em nuvem de documentos e licenças', btnText: 'Novo Documento' };
      case '/notificacoes': return { title: 'Notificações', subtitle: 'Central de alertas do sistema', btnText: '' };
      case '/configuracoes': return { title: 'Configurações', subtitle: 'Ajustes do sistema e perfil', btnText: '' };
      default: return { title: 'Licenças360', subtitle: 'Plataforma de gestão', btnText: 'Novo Item' };
    }
  };

  const { title, subtitle, btnText } = getHeaderInfo();

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setIsModalOpen(false);
    toast.success(`${btnText} cadastrado(a) com sucesso!`);
  };

  return (
    <>
      <header className="h-20 bg-card border-b border-card-border px-8 flex items-center justify-between sticky top-0 z-10">
        <div>
          <h1 className="text-2xl font-bold text-foreground tracking-tight">{title}</h1>
          <p className="text-sm text-muted mt-0.5">{subtitle}</p>
        </div>

        <div className="flex items-center gap-6">
          <div className="relative w-80">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-muted" />
            <input 
              type="text" 
              placeholder="Buscar licenças, empresas..." 
              className="w-full pl-9 pr-4 py-2 bg-background border border-card-border rounded-lg text-sm text-foreground focus:outline-none focus:border-primary transition-colors"
              onChange={(e) => {
                 if(e.target.value.length > 3) toast.info('Buscando em todo o sistema: ' + e.target.value);
              }}
            />
          </div>

          <Link href="/notificacoes" className="relative p-2 text-muted hover:text-foreground transition-colors cursor-pointer">
            <Bell className="w-5 h-5" />
            <span className="absolute top-1 right-1 w-4 h-4 bg-danger text-white text-[10px] font-bold flex items-center justify-center rounded-full border-2 border-card">
              3
            </span>
          </Link>

          {btnText && (
            <button onClick={() => setIsModalOpen(true)} className="flex items-center bg-primary hover:bg-primary-hover text-white font-medium py-2 px-4 rounded-lg transition-colors shadow-sm cursor-pointer">
              <Plus className="w-4 h-4 mr-2" />
              {btnText}
            </button>
          )}
        </div>
      </header>

      {/* Global Form Modal */}
      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title={`Cadastrar ${btnText}`}>
        <form onSubmit={handleSave} className="space-y-4">
          <div className="bg-[#fffbeb] border border-[#fef08a] rounded-lg p-3 text-sm text-yellow-800 mb-4">
            Este é um formulário dinâmico. Em produção, ele se adaptará aos campos exatos de <strong>{btnText}</strong>.
          </div>
          
          <div>
            <label className="block text-sm font-medium text-foreground mb-1">Nome Principal / Título</label>
            <input required type="text" placeholder="Digite aqui..." className="w-full px-3 py-2 bg-background border border-card-border rounded-lg text-sm focus:outline-none focus:border-primary" />
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-foreground mb-1">Categoria / Tipo</label>
              <select className="w-full px-3 py-2 bg-background border border-card-border rounded-lg text-sm focus:outline-none focus:border-primary">
                <option>Selecione uma opção</option>
                <option>Opção 1</option>
                <option>Opção 2</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-foreground mb-1">Empresa Vinculada</label>
              <select className="w-full px-3 py-2 bg-background border border-card-border rounded-lg text-sm focus:outline-none focus:border-primary">
                <option>Matriz</option>
                <option>Filial Centro</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-foreground mb-1">Observações Adicionais</label>
            <textarea rows={3} placeholder="Detalhes extras..." className="w-full px-3 py-2 bg-background border border-card-border rounded-lg text-sm focus:outline-none focus:border-primary"></textarea>
          </div>

          <div className="flex justify-end gap-3 pt-4 border-t border-card-border mt-6">
            <button type="button" onClick={() => setIsModalOpen(false)} className="px-4 py-2 border border-card-border rounded-lg text-sm font-medium hover:bg-slate-50 transition-colors">
              Cancelar
            </button>
            <button type="submit" className="px-4 py-2 bg-primary hover:bg-primary-hover text-white rounded-lg text-sm font-medium flex items-center transition-colors">
              <Save className="w-4 h-4 mr-2" />
              Salvar Registro
            </button>
          </div>
        </form>
      </Modal>
    </>
  );
}
