'use client';

import { useState } from 'react';
import { Search, Plus, Mail, Phone, MapPin, MoreVertical, Shield } from 'lucide-react';
import { toast } from 'sonner';
import { Modal } from '@/components/Modal';

export default function EquipesPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedUser, setSelectedUser] = useState<any>(null);
  const [modalMode, setModalMode] = useState<'view' | 'edit' | 'resetPassword'>('view');

  const [colaboradores, setColaboradores] = useState([
    { name: 'Maria Santos', role: 'Gerente Operacional', email: 'maria.santos@tech.com', phone: '(11) 98765-4321', company: 'Tech Solutions LTDA', type: 'Admin', status: 'Ativo', avatar: 'MS' },
    { name: 'João Silva', role: 'Analista de Compliance', email: 'joao.silva@tech.com', phone: '(11) 91234-5678', company: 'Tech Solutions LTDA', type: 'Editor', status: 'Ativo', avatar: 'JS' },
    { name: 'Carlos Mendes', role: 'Diretor', email: 'carlos@abc.com', phone: '(21) 99999-8888', company: 'Indústria ABC S.A.', type: 'Admin', status: 'Inativo', avatar: 'CM' },
    { name: 'Ana Costa', role: 'Assistente Administrativo', email: 'ana.costa@rubinho.com', phone: '(31) 97777-6666', company: 'Bar Rubinho', type: 'Visualizador', status: 'Ativo', avatar: 'AC' },
  ]);

  const filteredEquipes = colaboradores.filter(user => user.name.toLowerCase().includes(searchTerm.toLowerCase()) || user.company.toLowerCase().includes(searchTerm.toLowerCase()));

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
                placeholder="Buscar por nome, email ou empresa..." 
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-9 pr-4 py-2.5 bg-card border border-card-border rounded-xl text-sm focus:outline-none focus:border-primary transition-colors"
              />
            </div>
            <select onChange={(e) => toast.info(`Filtro alterado para: ${e.target.value}`)} className="px-4 py-2.5 bg-card border border-card-border rounded-xl text-sm text-foreground focus:outline-none focus:border-primary min-w-[150px]">
              <option>Todas Empresas</option>
            </select>
          </div>
          {/* "Novo Colaborador" is handled in TopHeader */}
        </div>

        {/* List */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredEquipes.map((user, i) => (
            <div key={i} className="bg-card border border-card-border rounded-xl p-6 shadow-sm hover:border-primary transition-colors group">
              
              <div className="flex justify-between items-start mb-4">
                <div className="flex items-center gap-4">
                  <div className={`w-12 h-12 rounded-full flex items-center justify-center text-white font-bold text-lg ${user.status === 'Ativo' ? 'bg-[#1e40af]' : 'bg-slate-300'}`}>
                    {user.avatar}
                  </div>
                  <div>
                    <h3 className="font-bold text-foreground text-lg leading-tight">{user.name}</h3>
                    <p className="text-sm text-primary font-medium">{user.role}</p>
                  </div>
                </div>
                <button className="p-1.5 text-muted hover:text-foreground" onClick={() => toast('Opções do usuário')}>
                  <MoreVertical className="w-5 h-5" />
                </button>
              </div>

              <div className="space-y-2 mb-6">
                <div className="flex items-center text-sm text-muted">
                  <Mail className="w-4 h-4 mr-2" />
                  {user.email}
                </div>
                <div className="flex items-center text-sm text-muted">
                  <Phone className="w-4 h-4 mr-2" />
                  {user.phone}
                </div>
                <div className="flex items-center text-sm text-muted">
                  <MapPin className="w-4 h-4 mr-2" />
                  {user.company}
                </div>
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-card-border">
                <div className="flex items-center gap-2">
                  <Shield className="w-4 h-4 text-muted" />
                  <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">{user.type}</span>
                </div>
                <span className={`text-[10px] font-bold px-2 py-1 rounded-full uppercase tracking-wider ${user.status === 'Ativo' ? 'bg-success text-white' : 'bg-slate-200 text-slate-500'}`}>
                  {user.status}
                </span>
              </div>

              <button onClick={() => { setSelectedUser(user); setModalMode('view'); }} className="w-full mt-4 border border-card-border text-foreground text-sm font-medium py-2 rounded-lg hover:bg-slate-50 transition-colors">
                Ver Perfil
              </button>

            </div>
          ))}
        </div>

        {filteredEquipes.length === 0 && (
          <div className="text-center py-10 bg-card border border-card-border rounded-xl">
            <Search className="w-12 h-12 text-muted mx-auto mb-3 opacity-50" />
            <p className="text-foreground font-medium">Nenhum colaborador encontrado com os filtros atuais.</p>
          </div>
        )}

      </div>

      <Modal 
        isOpen={selectedUser !== null} 
        onClose={() => { setSelectedUser(null); setModalMode('view'); }} 
        title={
          modalMode === 'view' ? `Perfil de ${selectedUser?.name}` :
          modalMode === 'edit' ? `Editar Perfil: ${selectedUser?.name}` :
          `Redefinir Senha: ${selectedUser?.name}`
        }
      >
         {selectedUser && (
           <div className="space-y-6">
             {modalMode === 'view' && (
               <>
                 <div className="flex items-center gap-4">
                    <div className={`w-20 h-20 rounded-full flex items-center justify-center text-white font-bold text-3xl ${selectedUser.status === 'Ativo' ? 'bg-[#1e40af]' : 'bg-slate-300'}`}>
                      {selectedUser.avatar}
                    </div>
                    <div>
                      <h2 className="text-2xl font-bold text-foreground">{selectedUser.name}</h2>
                      <p className="text-muted">{selectedUser.role} • {selectedUser.company}</p>
                    </div>
                 </div>

                 <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-muted mb-1">E-mail</label>
                      <p className="font-medium text-foreground">{selectedUser.email}</p>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-muted mb-1">Telefone</label>
                      <p className="font-medium text-foreground">{selectedUser.phone}</p>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-muted mb-1">Nível de Acesso</label>
                      <p className="font-medium text-foreground uppercase text-xs tracking-wider bg-slate-100 inline-block px-2 py-1 rounded">{selectedUser.type}</p>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-muted mb-1">Status</label>
                      <p className={`font-medium ${selectedUser.status === 'Ativo' ? 'text-success' : 'text-slate-400'}`}>{selectedUser.status}</p>
                    </div>
                 </div>

                 <div className="border-t border-card-border pt-4 mt-6 flex justify-end gap-3">
                   <button onClick={() => setModalMode('resetPassword')} className="px-4 py-2 border border-card-border rounded-lg text-sm font-medium hover:bg-slate-50 transition-colors">Redefinir Senha</button>
                   <button onClick={() => setModalMode('edit')} className="px-4 py-2 bg-primary text-white rounded-lg text-sm font-medium hover:bg-primary-hover transition-colors">Editar Perfil</button>
                 </div>
               </>
             )}

             {modalMode === 'edit' && (
               <form 
                 onSubmit={(e) => {
                   e.preventDefault();
                   const form = e.currentTarget;
                   const name = (form.elements.namedItem('name') as HTMLInputElement).value;
                   const role = (form.elements.namedItem('role') as HTMLInputElement).value;
                   const email = (form.elements.namedItem('email') as HTMLInputElement).value;
                   const phone = (form.elements.namedItem('phone') as HTMLInputElement).value;
                   const type = (form.elements.namedItem('type') as HTMLSelectElement).value;
                   const status = (form.elements.namedItem('status') as HTMLSelectElement).value;

                   setColaboradores(colaboradores.map(user => {
                     if (user.email === selectedUser.email) {
                       return {
                         ...user,
                         name,
                         role,
                         email,
                         phone,
                         type,
                         status,
                         avatar: name.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase()
                       };
                     }
                     return user;
                   }));

                   setSelectedUser({
                     ...selectedUser,
                     name,
                     role,
                     email,
                     phone,
                     type,
                     status,
                     avatar: name.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase()
                   });

                   toast.success('Perfil atualizado com sucesso!');
                   setModalMode('view');
                 }}
                 className="space-y-4"
               >
                 <div>
                   <label className="block text-sm font-medium text-foreground mb-1">Nome Completo</label>
                   <input required name="name" type="text" defaultValue={selectedUser.name} className="w-full px-3 py-2 bg-background border border-card-border rounded-lg text-sm focus:outline-none focus:border-primary" />
                 </div>
                 <div className="grid grid-cols-2 gap-4">
                   <div>
                     <label className="block text-sm font-medium text-foreground mb-1">Cargo</label>
                     <input required name="role" type="text" defaultValue={selectedUser.role} className="w-full px-3 py-2 bg-background border border-card-border rounded-lg text-sm focus:outline-none focus:border-primary" />
                   </div>
                   <div>
                     <label className="block text-sm font-medium text-foreground mb-1">Telefone</label>
                     <input required name="phone" type="text" defaultValue={selectedUser.phone} className="w-full px-3 py-2 bg-background border border-card-border rounded-lg text-sm focus:outline-none focus:border-primary" />
                   </div>
                 </div>
                 <div>
                   <label className="block text-sm font-medium text-foreground mb-1">E-mail</label>
                   <input required name="email" type="email" defaultValue={selectedUser.email} className="w-full px-3 py-2 bg-background border border-card-border rounded-lg text-sm focus:outline-none focus:border-primary" />
                 </div>
                 <div className="grid grid-cols-2 gap-4">
                   <div>
                     <label className="block text-sm font-medium text-foreground mb-1">Nível de Acesso</label>
                     <select name="type" defaultValue={selectedUser.type} className="w-full px-3 py-2 bg-background border border-card-border rounded-lg text-sm focus:outline-none focus:border-primary">
                       <option value="Admin">Admin</option>
                       <option value="Editor">Editor</option>
                       <option value="Visualizador">Visualizador</option>
                     </select>
                   </div>
                   <div>
                     <label className="block text-sm font-medium text-foreground mb-1">Status</label>
                     <select name="status" defaultValue={selectedUser.status} className="w-full px-3 py-2 bg-background border border-card-border rounded-lg text-sm focus:outline-none focus:border-primary">
                       <option value="Ativo">Ativo</option>
                       <option value="Inativo">Inativo</option>
                     </select>
                   </div>
                 </div>

                 <div className="border-t border-card-border pt-4 mt-6 flex justify-end gap-3">
                   <button type="button" onClick={() => setModalMode('view')} className="px-4 py-2 border border-card-border rounded-lg text-sm font-medium hover:bg-slate-50 transition-colors">
                     Cancelar
                   </button>
                   <button type="submit" className="px-4 py-2 bg-primary text-white rounded-lg text-sm font-medium hover:bg-primary-hover transition-colors">
                     Salvar Alterações
                   </button>
                 </div>
               </form>
             )}

             {modalMode === 'resetPassword' && (
               <form 
                 onSubmit={(e) => {
                   e.preventDefault();
                   const form = e.currentTarget;
                   const pass = (form.elements.namedItem('new_password') as HTMLInputElement).value;
                   const confirm = (form.elements.namedItem('confirm_password') as HTMLInputElement).value;

                   if (pass !== confirm) {
                     toast.error('As senhas não coincidem!');
                     return;
                   }

                   toast.success(`Senha de ${selectedUser.name} redefinida com sucesso!`);
                   setModalMode('view');
                 }}
                 className="space-y-4"
               >
                 <div className="bg-slate-50 border border-slate-200 rounded-lg p-4">
                   <p className="text-xs text-muted">Defina uma nova senha de acesso temporária para este colaborador.</p>
                 </div>
                 <div>
                   <label className="block text-sm font-medium text-foreground mb-1">Nova Senha</label>
                   <input required name="new_password" type="password" placeholder="••••••••" className="w-full px-3 py-2 bg-background border border-card-border rounded-lg text-sm focus:outline-none focus:border-primary" />
                 </div>
                 <div>
                   <label className="block text-sm font-medium text-foreground mb-1">Confirmar Nova Senha</label>
                   <input required name="confirm_password" type="password" placeholder="••••••••" className="w-full px-3 py-2 bg-background border border-card-border rounded-lg text-sm focus:outline-none focus:border-primary" />
                 </div>

                 <div className="border-t border-card-border pt-4 mt-6 flex justify-end gap-3">
                   <button type="button" onClick={() => setModalMode('view')} className="px-4 py-2 border border-card-border rounded-lg text-sm font-medium hover:bg-slate-50 transition-colors">
                     Cancelar
                   </button>
                   <button type="submit" className="px-4 py-2 bg-primary text-white rounded-lg text-sm font-medium hover:bg-primary-hover transition-colors">
                     Confirmar Nova Senha
                   </button>
                 </div>
               </form>
             )}
           </div>
         )}
      </Modal>
    </>
  );
}
