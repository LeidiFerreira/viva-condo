"use client";

import { useEffect, useState } from "react";
import { Search, Plus, Trash2, Edit, Home } from "lucide-react";
import { IUnidade } from "@/services/unidade.service";
import { ICondominio } from "@/services/condominio.service";
import { IMorador } from "@/services/morador.service";
import { RegisterUnidadeModal } from "@/components/RegisterUnidadeModal";
import { ConfirmModal } from "@/components/ConfirmModal";

export default function UnidadesPage() {
  const [unidades, setUnidades] = useState<IUnidade[]>([]);
  const [condominios, setCondominios] = useState<ICondominio[]>([]);
  const [moradores, setMoradores] = useState<IMorador[]>([]);
  
  const [loading, setLoading] = useState(true);
  const [busca, setBusca] = useState("");
  
  // Modais
  const [isRegisterOpen, setIsRegisterOpen] = useState(false);
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [itemParaExcluir, setItemParaExcluir] = useState<IUnidade | null>(null);
  const [itemParaEditar, setItemParaEditar] = useState<IUnidade | null>(null);
  const [toast, setToast] = useState<{ msg: string; type: 'success' | 'error' } | null>(null);

  // 1. BUSCAR DADOS
  const fetchData = async () => {
    setLoading(true);
    try {
      // Busca paralela de tudo que a tela precisa
      const [resUnidades, resCondominios, resMoradores] = await Promise.all([
        fetch("/api/unidades"),
        fetch("/api/condominios"),
        fetch("/api/moradores")
      ]);

      if (resUnidades.ok && resCondominios.ok && resMoradores.ok) {
        setUnidades(await resUnidades.json());
        setCondominios(await resCondominios.json());
        setMoradores(await resMoradores.json());
      } else {
        throw new Error("Erro ao carregar dados das APIs.");
      }
    } catch (error) {
      console.error(error);
      setToast({ msg: "Erro ao carregar dados.", type: "error" });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchData(); }, []);

  // 2. FILTRO DE PESQUISA
  const dadosFiltrados = unidades.filter(u => 
    u.identificacao.toLowerCase().includes(busca.toLowerCase()) ||
    u.condominio?.nome_condominio.toLowerCase().includes(busca.toLowerCase()) ||
    u.proprietario?.toLowerCase().includes(busca.toLowerCase())
  );

  // 3. SALVAR (CRIAR OU EDITAR)
  const handleSave = async (dados: any) => {
    try {
      const url = itemParaEditar ? `/api/unidades/${itemParaEditar.id_unidade}` : "/api/unidades";
      const method = itemParaEditar ? "PUT" : "POST";
      
      const res = await fetch(url, {
        method,
        body: JSON.stringify(dados),
        headers: { "Content-Type": "application/json" }
      });

      if (res.ok) {
        setToast({ msg: itemParaEditar ? "Unidade atualizada!" : "Unidade criada!", type: "success" });
        fetchData();
      } else {
        throw new Error();
      }
    } catch (e) {
      setToast({ msg: "Erro ao salvar.", type: "error" });
    } finally {
      setTimeout(() => setToast(null), 3000);
    }
  };

  // 4. EXCLUIR
  const handleDelete = async () => {
    if (!itemParaExcluir) return;
    try {
      const res = await fetch(`/api/unidades/${itemParaExcluir.id_unidade}`, { method: "DELETE" });
      if (res.ok) {
        setUnidades(prev => prev.filter(u => u.id_unidade !== itemParaExcluir.id_unidade));
        setToast({ msg: "Excluído com sucesso!", type: "success" });
        setIsDeleteOpen(false);
      } else {
        throw new Error();
      }
    } catch (e) {
      setToast({ msg: "Erro ao excluir.", type: "error" });
    } finally {
      setTimeout(() => setToast(null), 3000);
    }
  };

  // Função auxiliar para cor do status
  const getStatusColor = (status: string) => {
    switch(status) {
      case 'Ocupado': return 'bg-green-100 text-green-700';
      case 'Vazio': return 'bg-yellow-100 text-yellow-700';
      case 'Reforma': return 'bg-orange-100 text-orange-700';
      case 'Alugado': return 'bg-blue-100 text-blue-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  return (
    <div className="p-8 ml-64 bg-gray-50 min-h-screen font-sans text-gray-900 relative">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-gray-800 flex items-center gap-2">
          Unidades
        </h1>
        <button 
          onClick={() => { setItemParaEditar(null); setIsRegisterOpen(true); }}
          className="bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-4 rounded-lg shadow flex items-center gap-2 transition-colors"
        >
          <Plus size={18} /> Nova Unidade
        </button>
      </div>

      <div className="bg-white rounded-lg shadow overflow-hidden border border-gray-200">
        <div className="p-4 border-b border-gray-100 bg-white">
          <div className="relative max-w-md">
            <Search className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
            <input 
              type="text" 
              placeholder="Buscar unidade, proprietário ou condomínio..." 
              className="pl-9 pr-4 py-2 border rounded-md w-full outline-none focus:ring-2 focus:ring-blue-500"
              value={busca} 
              onChange={e => setBusca(e.target.value)} 
            />
          </div>
        </div>

        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-bold text-gray-500 uppercase">Identificação</th>
              <th className="px-6 py-3 text-left text-xs font-bold text-gray-500 uppercase">Condomínio</th>
              <th className="px-6 py-3 text-left text-xs font-bold text-gray-500 uppercase">Bloco</th>
              <th className="px-6 py-3 text-left text-xs font-bold text-gray-500 uppercase">Proprietário</th>
              <th className="px-6 py-3 text-left text-xs font-bold text-gray-500 uppercase">Status</th>
              <th className="px-6 py-3 text-right text-xs font-bold text-gray-500 uppercase">Ação</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200 bg-white">
            {loading ? (
              <tr><td colSpan={6} className="text-center py-8 text-gray-500">Carregando...</td></tr>
            ) : dadosFiltrados.length > 0 ? (
              dadosFiltrados.map((item) => (
                <tr key={item.id_unidade} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4 font-medium text-gray-900">{item.identificacao}</td>
                  <td className="px-6 py-4 text-gray-500">{item.condominio?.nome_condominio || '-'}</td>
                  <td className="px-6 py-4 text-gray-500">{item.bloco}</td>
                  <td className="px-6 py-4 text-gray-500">{item.proprietario || '-'}</td>
                  <td className="px-6 py-4">
                    <span className={`px-2 py-1 rounded-full text-xs font-bold ${getStatusColor(item.status)}`}>
                      {item.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right flex justify-end gap-2">
                    <button 
                      onClick={() => { setItemParaEditar(item); setIsRegisterOpen(true); }} 
                      className="text-gray-400 hover:text-blue-600 transition-colors"
                      title="Editar"
                    >
                      <Edit size={18} />
                    </button>
                    <button 
                      onClick={() => { setItemParaExcluir(item); setIsDeleteOpen(true); }} 
                      className="text-gray-400 hover:text-red-600 transition-colors"
                      title="Excluir"
                    >
                      <Trash2 size={18} />
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr><td colSpan={6} className="text-center py-8 text-gray-500">Nenhuma unidade encontrada.</td></tr>
            )}
          </tbody>
        </table>
      </div>

      <RegisterUnidadeModal 
        isOpen={isRegisterOpen} 
        onClose={() => setIsRegisterOpen(false)} 
        onSave={handleSave} 
        listaCondominios={condominios}
        listaMoradores={moradores}
        initialData={itemParaEditar}
      />

      <ConfirmModal 
        isOpen={isDeleteOpen} 
        onClose={() => setIsDeleteOpen(false)} 
        onConfirm={handleDelete} 
        title="Excluir Unidade" 
        message={`Tem certeza que deseja excluir ${itemParaExcluir?.identificacao}?`} 
      />

      {toast && (
        <div className={`fixed bottom-4 right-4 px-4 py-2 rounded shadow-lg text-white font-medium animate-bounce z-50
          ${toast.type === 'success' ? 'bg-green-600' : 'bg-red-600'}`}>
          {toast.msg}
        </div>
      )}
    </div>
  );
}