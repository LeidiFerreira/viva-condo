"use client";

import { useEffect, useState } from "react";
import { Search, UserPlus, Trash2, Edit } from "lucide-react";
import { IMorador } from "@/services/morador.service";
import { ICondominio } from "@/services/condominio.service"; 
import { RegisterMoradorModal } from "@/components/RegisterMoradorModal";
import { ConfirmModal } from "@/components/ConfirmModal"; 

export default function MoradoresPage() {
  const [moradores, setMoradores] = useState<IMorador[]>([]);
  const [condominios, setCondominios] = useState<ICondominio[]>([]);
  const [loading, setLoading] = useState(true);
  const [busca, setBusca] = useState("");
  
  // Modais
  const [isRegisterOpen, setIsRegisterOpen] = useState(false);
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [moradorParaExcluir, setMoradorParaExcluir] = useState<IMorador | null>(null);
  
  // Edição
  const [moradorParaEditar, setMoradorParaEditar] = useState<IMorador | null>(null);
  
  const [toast, setToast] = useState<{ msg: string; type: 'success' | 'error' } | null>(null);

  const fetchData = async () => {
    setLoading(true);
    try {
      const [resMoradores, resCondominios] = await Promise.all([
        fetch("/api/moradores"),
        fetch("/api/condominios")
      ]);

      if (!resMoradores.ok) throw new Error("Erro API Moradores");
      if (!resCondominios.ok) throw new Error("Erro API Condomínios");

      const dataMoradores = await resMoradores.json();
      const dataCondominios = await resCondominios.json();

      setMoradores(dataMoradores);
      setCondominios(dataCondominios);
    } catch (error) {
      console.error("Erro ao buscar dados", error);
      setToast({ msg: "Erro ao carregar dados.", type: "error" });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const dadosFiltrados = moradores.filter((m) => {
    const termo = busca.toLowerCase();
    return (
      m.nome?.toLowerCase().includes(termo) ||
      m.condominio?.nome_condominio?.toLowerCase().includes(termo) ||
      m.unidade?.toLowerCase().includes(termo)
    );
  });

  const abrirCadastro = () => {
    setMoradorParaEditar(null);
    setIsRegisterOpen(true);
  };

  const abrirEdicao = (morador: IMorador) => {
    setMoradorParaEditar(morador);
    setIsRegisterOpen(true);
  };

  const handleSaveMorador = async (dados: any) => {
    try {
      let res;
      if (moradorParaEditar) {
        // PUT (Editar)
        res = await fetch(`/api/moradores/${moradorParaEditar.id_morador}`, {
          method: "PUT",
          body: JSON.stringify(dados),
          headers: { "Content-Type": "application/json" }
        });
      } else {
        // POST (Criar)
        res = await fetch("/api/moradores", {
          method: "POST",
          body: JSON.stringify(dados),
          headers: { "Content-Type": "application/json" }
        });
      }

      if (res.ok) {
        setToast({ 
          msg: moradorParaEditar ? "Morador atualizado!" : "Morador cadastrado!", 
          type: "success" 
        });
        fetchData();
      } else {
        throw new Error("Erro ao salvar");
      }
    } catch (error) {
      setToast({ msg: "Erro ao salvar morador.", type: "error" });
    } finally {
      setTimeout(() => setToast(null), 3000);
    }
  };

  const confirmarExclusao = async () => {
    if (!moradorParaExcluir) return;
    try {
      const res = await fetch(`/api/moradores/${moradorParaExcluir.id_morador}`, {
        method: "DELETE",
      });
      
      if (res.ok) {
        setMoradores(prev => prev.filter(m => m.id_morador !== moradorParaExcluir.id_morador));
        setToast({ msg: "Morador excluído.", type: "success" });
        setIsDeleteOpen(false);
      } else {
        throw new Error();
      }
    } catch (error) {
      setToast({ msg: "Erro ao excluir morador.", type: "error" });
    } finally {
      setTimeout(() => setToast(null), 3000);
    }
  };

  // --- NOVA FUNÇÃO: Definir cor do badge ---
  const getBadgeColor = (tipo: string) => {
    switch (tipo) {
      case 'Proprietário':
        return 'bg-green-100 text-green-800'; // Verde
      case 'Inquilino':
        return 'bg-blue-100 text-blue-800';   // Azul
      case 'Visitante':
        return 'bg-yellow-100 text-yellow-800'; // Amarelo
      default:
        return 'bg-gray-100 text-gray-800';   // Cinza (Padrão)
    }
  };

  return (
    <div className="p-8 ml-64 bg-gray-50 min-h-screen font-sans text-gray-900 relative">
      
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-gray-800">Moradores</h1>
        
        <button 
          onClick={abrirCadastro}
          className="bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-4 rounded-lg shadow transition-colors flex items-center gap-2"
        >
          <UserPlus size={18} /> Novo Morador
        </button>
      </div>

      <div className="bg-white rounded-lg shadow overflow-hidden border border-gray-200">
        <div className="p-4 border-b border-gray-100 bg-white">
          <div className="relative max-w-md">
            <Search className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
            <input 
              type="text" 
              placeholder="Pesquisar por nome, condomínio ou unidade..." 
              className="pl-9 pr-4 py-2 border border-gray-200 rounded-md w-full focus:ring-2 focus:ring-blue-500 outline-none"
              value={busca}
              onChange={(e) => setBusca(e.target.value)}
            />
          </div>
        </div>

        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Nome</th>
              <th className="px-6 py-3 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Contato</th>
              <th className="px-6 py-3 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Condomínio</th>
              <th className="px-6 py-3 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Unidade</th>
              <th className="px-6 py-3 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Tipo</th>
              <th className="px-6 py-3 text-right text-xs font-bold text-gray-500 uppercase tracking-wider">Ação</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200 bg-white">
            {loading ? (
               <tr><td colSpan={6} className="px-6 py-8 text-center text-gray-500">Carregando...</td></tr>
            ) : dadosFiltrados.length > 0 ? (
              dadosFiltrados.map((item) => (
                <tr key={item.id_morador} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <div className="h-8 w-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-700 font-bold text-xs mr-3">
                        {item.nome ? item.nome.charAt(0).toUpperCase() : '-'}
                      </div>
                      <div className="text-sm font-medium text-gray-900">{item.nome}</div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{item.contato}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {item.condominio?.nome_condominio || '-'}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{item.unidade}</td>
                  
                  {/* AQUI: Usando a função getBadgeColor para cores diferentes */}
                  <td className="px-6 py-4 whitespace-nowrap text-sm">
                    <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full 
                      ${getBadgeColor(item.tipo)}`}>
                      {item.tipo}
                    </span>
                  </td>

                  <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium flex justify-end gap-2">
                    <button 
                      onClick={() => abrirEdicao(item)}
                      className="text-gray-400 hover:text-blue-600 transition-colors"
                      title="Editar"
                    >
                      <Edit size={18} />
                    </button>
                    <button 
                      onClick={() => { setMoradorParaExcluir(item); setIsDeleteOpen(true); }}
                      className="text-gray-400 hover:text-red-600 transition-colors"
                      title="Excluir"
                    >
                      <Trash2 size={18} />
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr><td colSpan={6} className="px-6 py-8 text-center text-gray-500">Nenhum morador encontrado.</td></tr>
            )}
          </tbody>
        </table>
      </div>

      <RegisterMoradorModal 
        isOpen={isRegisterOpen}
        onClose={() => setIsRegisterOpen(false)}
        onSave={handleSaveMorador}
        listaCondominios={condominios}
        initialData={moradorParaEditar}
      />

      <ConfirmModal
        isOpen={isDeleteOpen}
        onClose={() => setIsDeleteOpen(false)}
        onConfirm={confirmarExclusao}
        title="Excluir Morador"
        message={`Tem certeza que deseja excluir ${moradorParaExcluir?.nome}?`}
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