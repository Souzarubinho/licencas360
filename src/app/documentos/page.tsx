'use client';

import { useState, useRef } from 'react';
import { Search, Upload, Folder, Lightbulb, Building2, FileText, ChevronRight, ChevronDown, MoreVertical } from 'lucide-react';
import { toast } from 'sonner';

const empresasData = [
  { id: 1, name: 'Tech Solutions LTDA', filiais: 3, cnpj: '12.345.678/0001-90', city: 'São Paulo, SP', type: 'Bombeiro', badges: [ { label: '3 Ativas', color: 'bg-blue-600' }, { label: '1 Vencendo', color: 'bg-blue-600' }, { label: '1 Vencidas', color: 'bg-blue-600' } ] },
  { id: 2, name: 'Indústria ABC S.A.', filiais: 2, cnpj: '98.765.432/0001-10', city: 'Rio de Janeiro, RJ', type: 'Ambiental', badges: [ { label: '1 Ativas', color: 'bg-blue-600' }, { label: '1 Vencendo', color: 'bg-blue-600' }, { label: '1 Vencidas', color: 'bg-blue-600' } ] },
  { id: 3, name: 'Bar Rubinho', filiais: 2, cnpj: '45.678.901/0001-23', city: 'Belo Horizonte, MG', type: 'Vigilância Sanitária', badges: [ { label: '3 Ativas', color: 'bg-blue-600' }, { label: '1 Vencendo', color: 'bg-blue-600' } ] },
  { id: 4, name: 'Construtora Delta', filiais: 1, cnpj: '11.222.333/0001-44', city: 'Curitiba, PR', type: 'Funcionamento', badges: [ { label: '1 Ativas', color: 'bg-blue-600' }, { label: '1 Vencidas', color: 'bg-blue-600' } ] },
];

export default function DocumentosPage() {
  const [expandedId, setExpandedId] = useState<number | null>(null);
  const [activeFolder, setActiveFolder] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [documents, setDocuments] = useState<any[]>([
    { id: 1, name: 'Contrato Social Consolidado.pdf', category: 'Funcionamento', companyId: 1, filial: 'Matriz', updatedAt: '2 dias atrás', status: 'Ativo', statusColor: 'success' },
    { id: 2, name: 'AVCB Bombeiros - Centro.pdf', category: 'Bombeiro', companyId: 1, filial: 'Filial Centro', updatedAt: '15 dias atrás', status: 'Vencendo', statusColor: 'warning' },
    { id: 3, name: 'Alvará de Funcionamento.pdf', category: 'Funcionamento', companyId: 1, filial: 'Filial Centro', updatedAt: '30 dias atrás', status: 'Ativo', statusColor: 'success' },
    { id: 4, name: 'Licença Sanitária Prefeitura.pdf', category: 'Vigilância Sanitária', companyId: 1, filial: 'Matriz', updatedAt: '5 dias atrás', status: 'Vencendo', statusColor: 'warning' },
    { id: 5, name: 'Licença Operação Ambiental CETESB.pdf', category: 'Ambiental', companyId: 2, filial: 'Matriz', updatedAt: '10 dias atrás', status: 'Vencida', statusColor: 'danger' },
    { id: 6, name: 'Vigilância Sanitária - Alimentos.pdf', category: 'Vigilância Sanitária', companyId: 3, filial: 'Matriz', updatedAt: '12 dias atrás', status: 'Ativo', statusColor: 'success' },
    { id: 7, name: 'Termo de Vistoria de Funcionamento.pdf', category: 'Funcionamento', companyId: 3, filial: 'Filial 1', updatedAt: '20 dias atrás', status: 'Ativo', statusColor: 'success' },
    { id: 8, name: 'Laudo Técnico de Ruídos.pdf', category: 'Ambiental', companyId: 2, filial: 'Matriz', updatedAt: '18 dias atrás', status: 'Ativo', statusColor: 'success' },
    { id: 9, name: 'Vistoria Bombeiros - Matriz.pdf', category: 'Bombeiro', companyId: 1, filial: 'Matriz', updatedAt: '4 dias atrás', status: 'Ativo', statusColor: 'success' },
    { id: 10, name: 'Controle de Pragas Sanitário.pdf', category: 'Vigilância Sanitária', companyId: 3, filial: 'Filial 1', updatedAt: '1 dia atrás', status: 'Ativo', statusColor: 'success' },
  ]);

  const toggleExpand = (id: number) => {
    if (expandedId === id) setExpandedId(null);
    else setExpandedId(id);
  };

  const handleUploadClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      const newFile = e.target.files[0];
      const category = activeFolder || 'Funcionamento';
      const companyId = expandedId || 1;
      
      const newDoc = {
        id: documents.length + 1,
        name: newFile.name,
        category: category,
        companyId: companyId,
        filial: 'Matriz',
        updatedAt: 'Agora mesmo',
        status: 'Ativo',
        statusColor: 'success'
      };
      
      setDocuments([...documents, newDoc]);
      toast.success(`Arquivo "${newFile.name}" enviado com sucesso para a pasta "${category}"!`);
    }
  };

  const handleDownload = (filename: string) => {
    const element = document.createElement("a");
    const file = new Blob(["Simulação de download do documento: " + filename], {type: 'text/plain'});
    element.href = URL.createObjectURL(file);
    element.download = filename;
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
    toast.success(`Download de "${filename}" concluído com sucesso!`);
  };

  const getCompanyDocCount = (companyId: number) => {
    return documents.filter(doc => {
      const matchesCompany = doc.companyId === companyId;
      const matchesFolder = activeFolder ? doc.category === activeFolder : true;
      return matchesCompany && matchesFolder;
    }).length;
  };

  const getCompanyDocs = (companyId: number) => {
    return documents.filter(doc => {
      const matchesCompany = doc.companyId === companyId;
      const matchesFolder = activeFolder ? doc.category === activeFolder : true;
      const matchesSearch = searchTerm ? doc.name.toLowerCase().includes(searchTerm.toLowerCase()) : true;
      return matchesCompany && matchesFolder && matchesSearch;
    });
  };

  const filteredEmpresas = empresasData.filter(emp => {
    const matchesSearch = emp.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFolder = activeFolder ? getCompanyDocCount(emp.id) > 0 : true;
    return matchesSearch && matchesFolder;
  });

  return (
    <div className="max-w-[1400px] mx-auto pb-12">
      
      {/* Hidden file input */}
      <input type="file" ref={fileInputRef} onChange={handleFileChange} className="hidden" />

      {/* Top Bar */}
      <div className="flex items-center justify-between mb-8">
        <div className="flex gap-4 flex-1 max-w-3xl">
          <div className="relative flex-1">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-muted" />
            <input 
              type="text" 
              placeholder="Buscar documento ou empresa..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-9 pr-4 py-2.5 bg-card border border-card-border rounded-xl text-sm focus:outline-none focus:border-primary transition-colors"
            />
          </div>
          <select className="px-4 py-2.5 bg-card border border-card-border rounded-xl text-sm text-foreground focus:outline-none focus:border-primary min-w-[150px]">
            <option>Todas Empresas</option>
          </select>
        </div>
        <button onClick={handleUploadClick} className="flex items-center bg-primary hover:bg-primary-hover text-white font-medium py-2.5 px-5 rounded-xl transition-colors shadow-sm">
          <Upload className="w-4 h-4 mr-2" />
          Upload
        </button>
      </div>

      {/* Storage Bar */}
      <div className="bg-card border border-card-border rounded-xl p-6 mb-6 shadow-sm flex items-center justify-between">
        <div>
          <h3 className="font-bold text-foreground text-sm mb-1">Armazenamento</h3>
          <p className="text-xs text-muted">{(documents.length * 0.3).toFixed(1)} GB de 10 GB utilizados • {documents.length} documentos</p>
        </div>
        <div className="flex-1 max-w-xl mx-8">
          <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
            <div className="h-full bg-primary rounded-full transition-all duration-1000" style={{ width: `${documents.length * 3}%` }}></div>
          </div>
        </div>
        <div className="text-sm font-bold text-primary">
          {documents.length * 3}% usado
        </div>
      </div>

      {/* Folders */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
        {[
          { name: 'Bombeiro', label: 'Bombeiro' },
          { name: 'Vigilância Sanitária', label: 'Vigilância Sanitária' },
          { name: 'Ambiental', label: 'Ambiental' },
          { name: 'Funcionamento', label: 'Funcionamento' }
        ].map((folder, i) => {
          const isActive = activeFolder === folder.name;
          const folderCount = documents.filter(doc => doc.category === folder.name).length;
          return (
            <div 
              key={i} 
              onClick={() => setActiveFolder(isActive ? null : folder.name)} 
              className={`bg-card border rounded-xl p-6 shadow-sm flex items-center gap-4 cursor-pointer transition-all ${isActive ? 'border-primary bg-primary/5 ring-1 ring-primary' : 'border-card-border hover:border-primary hover:shadow-md'}`}
            >
              <div className={`w-10 h-10 rounded-lg flex items-center justify-center shrink-0 ${isActive ? 'bg-primary/10' : ''}`}>
                <Folder className={`w-6 h-6 ${isActive ? 'text-primary fill-primary/20' : 'text-primary'}`} />
              </div>
              <div>
                <h3 className={`font-bold text-sm ${isActive ? 'text-primary' : 'text-foreground'}`}>{folder.label}</h3>
                <p className="text-xs text-muted mt-0.5">{folderCount} arquivos</p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Hint Alert */}
      <div className="bg-[#fffbeb] border border-[#fef08a] rounded-xl p-4 flex items-center gap-3 mb-8 shadow-sm">
        <Lightbulb className="w-5 h-5 text-yellow-500 shrink-0" />
        <p className="text-sm text-yellow-800 font-medium">
          <strong className="text-yellow-900">Dica:</strong> Os documentos estão organizados por empresa e filial. Expanda cada empresa para ver as filiais e seus respectivos documentos.
        </p>
      </div>

      {/* Company List Accordion */}
      <div className="space-y-4">
        {filteredEmpresas.map((empresa) => {
          const isExpanded = expandedId === empresa.id;
          const companyDocs = getCompanyDocs(empresa.id);
          
          return (
            <div key={empresa.id} className={`bg-card border ${isExpanded ? 'border-primary' : 'border-card-border'} rounded-xl shadow-sm transition-colors overflow-hidden`}>
              
              {/* Accordion Header */}
              <div onClick={() => toggleExpand(empresa.id)} className="p-5 flex items-center cursor-pointer hover:bg-slate-50 transition-colors">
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
                    <span>{empresa.city}</span>
                  </div>
                </div>

                <div className="flex items-center gap-1 mr-6 text-muted bg-slate-50 border border-slate-200 px-3 py-1.5 rounded-lg">
                  <FileText className="w-4 h-4" />
                  <span className="text-sm font-bold text-slate-600">{getCompanyDocCount(empresa.id)}</span>
                </div>

                <button className="p-2 text-muted hover:text-foreground" onClick={(e) => { e.stopPropagation(); toast.info('Opções da empresa'); }}>
                  <MoreVertical className="w-5 h-5" />
                </button>
                {isExpanded ? (
                  <ChevronDown className="w-5 h-5 text-primary ml-2 transition-transform" />
                ) : (
                  <ChevronRight className="w-5 h-5 text-muted ml-2 transition-transform" />
                )}
              </div>

              {/* Accordion Body */}
              {isExpanded && (
                <div className="border-t border-card-border bg-slate-50 p-6">
                  <h4 className="text-sm font-bold text-foreground mb-4">Filiais e Documentos {activeFolder ? `(${activeFolder})` : ''}:</h4>
                  {companyDocs.length > 0 ? (
                    <div className="space-y-3">
                      {companyDocs.map((doc) => (
                        <div key={doc.id} className="flex items-center justify-between bg-white p-3 border border-card-border rounded-lg shadow-sm">
                          <div className="flex items-center gap-3">
                            <FileText className={`w-4 h-4 text-${doc.statusColor || 'primary'}`} />
                            <div>
                              <p className="text-sm font-medium text-foreground">{doc.name}</p>
                              <p className="text-xs text-muted">{doc.filial} • {doc.category} • Atualizado {doc.updatedAt}</p>
                            </div>
                          </div>
                          <button 
                            onClick={(e) => {
                              e.stopPropagation();
                              handleDownload(doc.name);
                            }}
                            className="text-xs text-primary font-medium hover:underline transition-colors"
                          >
                            Download
                          </button>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="text-center py-6">
                      <p className="text-sm text-muted">Nenhum documento anexado para esta empresa na categoria atual.</p>
                      <button onClick={handleUploadClick} className="mt-3 text-sm text-primary font-medium hover:underline">Fazer Upload de Documento</button>
                    </div>
                  )}
                </div>
              )}
            </div>
          );
        })}
        {filteredEmpresas.length === 0 && (
          <div className="text-center py-10 bg-card border border-card-border rounded-xl">
            <Folder className="w-12 h-12 text-muted mx-auto mb-3 opacity-50" />
            <p className="text-foreground font-medium">Nenhuma empresa com documentos correspondentes.</p>
          </div>
        )}
      </div>

    </div>
  );
}
