import { FileText, ShieldAlert, Award, ChevronRight } from 'lucide-react';
import Link from 'next/link';

export default async function FilialPage({ params }: { params: { id: string } }) {
  // Mock data fetching based on ID
  const filialName = params.id === '1' ? 'Bar Rubinho - Matriz' 
                   : params.id === '2' ? 'Bar Rubinho - Centro' 
                   : 'Bar Rubinho - Sul';

  return (
    <div className="p-8 max-w-7xl mx-auto">
      {/* Breadcrumb & Header */}
      <div className="flex items-center text-sm text-muted mb-6">
        <Link href="/" className="hover:text-foreground transition-colors">Minhas Filiais</Link>
        <ChevronRight className="w-4 h-4 mx-2" />
        <span className="text-primary font-medium">{filialName}</span>
      </div>

      <header className="mb-8 flex justify-between items-end border-b border-[#262626] pb-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-foreground">{filialName}</h1>
          <div className="flex items-center gap-4 mt-3">
            <span className="bg-[#1a1a1a] border border-[#262626] px-3 py-1 rounded-md text-xs font-mono text-muted">CNPJ: 12.345.678/000{params.id}-99</span>
            <span className="bg-green-500/10 text-green-500 border border-green-500/20 px-3 py-1 rounded-md text-xs font-medium">Operação Regular</span>
          </div>
        </div>
        <button className="bg-primary hover:bg-primary-hover text-black font-semibold py-2 px-4 rounded-lg transition-colors shadow-[0_0_15px_rgba(0,255,65,0.3)]">
          + Novo Documento
        </button>
      </header>

      {/* Vault / Document Categories */}
      <h2 className="text-xl font-semibold mb-6">Cofre de Documentos</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        <div className="bg-[#141414] border border-[#262626] hover:border-primary/50 transition-colors rounded-xl p-6 cursor-pointer group">
          <div className="w-10 h-10 rounded-lg bg-blue-500/10 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
            <FileText className="w-5 h-5 text-blue-500" />
          </div>
          <h3 className="text-lg font-medium text-foreground">Documentos Societários</h3>
          <p className="text-sm text-muted mt-1">Contrato social, procurações e CNPJ.</p>
        </div>

        <div className="bg-[#141414] border border-[#262626] hover:border-primary/50 transition-colors rounded-xl p-6 cursor-pointer group">
          <div className="w-10 h-10 rounded-lg bg-orange-500/10 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
            <ShieldAlert className="w-5 h-5 text-orange-500" />
          </div>
          <h3 className="text-lg font-medium text-foreground">Bombeiros (AVCB)</h3>
          <p className="text-sm text-muted mt-1">Laudos, projetos e aprovações do corpo de bombeiros.</p>
        </div>

        <div className="bg-[#141414] border border-[#262626] hover:border-primary/50 transition-colors rounded-xl p-6 cursor-pointer group">
          <div className="w-10 h-10 rounded-lg bg-purple-500/10 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
            <Award className="w-5 h-5 text-purple-500" />
          </div>
          <h3 className="text-lg font-medium text-foreground">Vigilância Sanitária</h3>
          <p className="text-sm text-muted mt-1">Alvarás sanitários e licenças de funcionamento.</p>
        </div>
      </div>

      {/* Tasks specific to this Filial */}
      <div className="bg-[#141414] border border-[#262626] rounded-xl p-6 shadow-sm">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-lg font-semibold text-foreground">Tarefas Pendentes ({filialName})</h2>
          <span className="text-xs text-primary cursor-pointer hover:underline">Ver todas</span>
        </div>
        
        <div className="space-y-3">
          <div className="flex items-center p-3 rounded-md bg-[#1a1a1a] border-l-2 border-red-500">
            <input type="checkbox" className="w-4 h-4 mr-4 accent-primary" />
            <div className="flex-1">
              <p className="text-sm text-foreground">Renovar Alvará de Funcionamento</p>
              <p className="text-xs text-red-500 mt-1">Venceu há 2 dias</p>
            </div>
            <div className="text-right">
              <span className="text-xs bg-red-500/20 text-red-500 px-2 py-1 rounded">Alta Prioridade</span>
            </div>
          </div>
          
          <div className="flex items-center p-3 rounded-md bg-[#1a1a1a] border-l-2 border-yellow-500">
            <input type="checkbox" className="w-4 h-4 mr-4 accent-primary" />
            <div className="flex-1">
              <p className="text-sm text-foreground">Agendar Vistoria dos Bombeiros (AVCB)</p>
              <p className="text-xs text-yellow-500 mt-1">Vence em 15 dias</p>
            </div>
            <div className="text-right">
              <span className="text-xs bg-yellow-500/20 text-yellow-500 px-2 py-1 rounded">Média Prioridade</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
