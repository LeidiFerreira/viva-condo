"use client";

import { useEffect, useState } from "react";
import { ICondominio } from "@/services/condominio.service";
import { Search, Trash2, Edit } from "lucide-react";
import { ConfirmModal } from "@/components/ConfirmModal";
import { RegisterModal } from "@/components/RegisterModal";

export default function CondominiosPage() {
  const [condominios, setCondominios] = useState<ICondominio[]>([]);
  const [busca, setBusca] = useState("");
  const [loading, setLoading] = useState(true);
  
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isRegisterOpen, setIsRegisterOpen] = useState(false);
  
  const [condominioParaExcluir, setCondominioParaExcluir] = useState<ICondominio | null>(null);
  const [condominioParaEditar, setCondominioParaEditar] = useState<ICondominio | null>(null);

  const [excluindo, setExcluindo] = useState(false);
  const [toast, setToast] = useState<{ msg: string; type: 'success' | 'error' } | null>(null);

  const fetchCondominios = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/condominios");
      const data = await res.json();
      setCondominios(data);
    } catch (error) {
      console.error("Erro ao buscar", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCondominios();
  }, []);

  const condominiosFiltrados = condominios.filter((item) => {
    const termo = busca.toLowerCase();
    return (
      item.nome_condominio?.toLowerCase().includes(termo) ||
      item.endereco_condominio?.toLowerCase().includes(termo) ||
      item.cidade_condominio?.toLowerCase().includes(termo) ||
      item.tipo_condominio?.toLowerCase().includes(termo)
    );
  });

  const abrirModalExclusao = (condominio: ICondominio) => {
    setCondominioParaExcluir(condominio);
    setIsModalOpen(true);
  };

  const abrirModalEdicao = (condominio: ICondominio) => {
    setCondominioParaEditar(condominio);
    setIsRegisterOpen(true);
  };

  const abrirModalCadastro = () => {
    setCondominioParaEditar(null);
    setIsRegisterOpen(true);
  };

  const confirmarExclusao = async () => {
    if (!condominioParaExcluir) return;
    setExcluindo(true);
    try {
      const res = await fetch(`/api/condominios/${condominioParaExcluir.id_condominio}`, {
        method: "DELETE",
      });
      if (res.ok) {
        setCondominios((prev) => prev.filter((c) => c.id_condominio !== condominioParaExcluir.id_condominio));
        setToast({ msg: "Condomínio excluído com sucesso.", type: 'success' });
        setIsModalOpen(false);
      } else { throw new Error(); }
    } catch (error) {
      setToast({ msg: "Não foi possível excluir.", type: 'error' });
    } finally {
      setExcluindo(false);
      setTimeout(() => setToast(null), 3000);
    }
  };

  const handleSaveCondominio = async (dados: any) => {
    let res;
    
    if (condominioParaEditar) {
      res = await fetch(`/api/condominios/${condominioParaEditar.id_condominio}`, {
        method: "PUT",
        body: JSON.stringify(dados),
        headers: { "Content-Type": "application/json" }
      });
    } else {
      res = await fetch("/api/condominios", {
        method: "POST",
        body: JSON.stringify(dados),
        headers: { "Content-Type": "application/json" }
      });
    }

    if (res.ok) {
      setToast({ 
        msg: condominioParaEditar ? "Condomínio atualizado!" : "Condomínio cadastrado!", 
        type: "success" 
      });
      fetchCondominios();
      setTimeout(() => setToast(null), 3000);
    } else {
      throw new Error("Erro ao salvar");
    }
  };

  // --- NOVA FUNÇÃO DE CORES ---
  const getBadgeColor = (tipo: string) => {
    switch (tipo) {
      case 'Residencial':
        return 'bg-green-100 text-green-700'; // Verde
      case 'Comercial':
        return 'bg-blue-100 text-blue-700';   // Azul
      case 'Misto':
        return 'bg-purple-100 text-purple-700'; // Roxo
      default:
        return 'bg-gray-100 text-gray-700';   // Cinza (padrão)
    }
  };

  return (
    <div className="p-8 ml-64 bg-gray-50 min-h-screen relative font-sans text-gray-900">
      
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-gray-800">Condomínios</h1>
        
        <button 
          onClick={abrirModalCadastro}
          className="bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-4 rounded-lg shadow transition-colors flex items-center gap-2"
        >
          Cadastrar Condomínio
        </button>
      </div>

      <div className="relative mb-6 max-w-md bg-white rounded-md shadow-sm">
        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
          <Search className="h-5 w-5 text-gray-400" />
        </div>
        <input
          type="text"
          placeholder="Pesquisar"
          className="pl-10 pr-4 py-2 border border-gray-200 rounded-md w-full focus:ring-2 focus:ring-blue-500 outline-none"
          value={busca}
          onChange={(e) => setBusca(e.target.value)}
        />
      </div>

      <div className="bg-white rounded-lg shadow overflow-hidden border border-gray-200">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-white">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-bold text-gray-400 uppercase tracking-wider">#</th>
              <th className="px-6 py-3 text-left text-xs font-bold text-gray-400 uppercase tracking-wider">Nome</th>
              <th className="px-6 py-3 text-left text-xs font-bold text-gray-400 uppercase tracking-wider">Endereço</th>
              <th className="px-6 py-3 text-left text-xs font-bold text-gray-400 uppercase tracking-wider">Cidade</th>
              <th className="px-6 py-3 text-left text-xs font-bold text-gray-400 uppercase tracking-wider">UF</th>
              <th className="px-6 py-3 text-left text-xs font-bold text-gray-400 uppercase tracking-wider">Tipo</th>
              <th className="px-6 py-3 text-right text-xs font-bold text-gray-400 uppercase tracking-wider">Ação</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200 bg-white">
            {loading ? (
              <tr><td colSpan={7} className="px-6 py-8 text-center text-gray-500">Carregando...</td></tr>
            ) : condominiosFiltrados.length > 0 ? (
              condominiosFiltrados.map((item, index) => (
                <tr key={item.id_condominio} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4 text-sm text-gray-400">{(index + 1).toString().padStart(2, '0')}</td>
                  <td className="px-6 py-4 text-sm font-semibold text-gray-900">{item.nome_condominio}</td>
                  <td className="px-6 py-4 text-sm text-gray-600">{item.endereco_condominio}</td>
                  <td className="px-6 py-4 text-sm text-gray-600">{item.cidade_condominio}</td>
                  <td className="px-6 py-4 text-sm text-gray-600 uppercase">{item.uf_condominio}</td>
                  
                  {/* AQUI APLICAMOS A COR DO TIPO */}
                  <td className="px-6 py-4 text-sm">
                    <span className={`px-3 py-1 inline-flex text-xs leading-5 font-semibold rounded-full 
                      ${getBadgeColor(item.tipo_condominio)}`}>
                      {item.tipo_condominio}
                    </span>
                  </td>

                  <td className="px-6 py-4 text-right text-sm font-medium flex justify-end gap-2">
                    <button
                      onClick={() => abrirModalEdicao(item)}
                      className="text-gray-400 hover:text-blue-600 transition-colors"
                      title="Editar"
                    >
                      <Edit className="w-5 h-5" />
                    </button>
                    
                    <button
                      onClick={() => abrirModalExclusao(item)}
                      className="text-gray-400 hover:text-red-600 transition-colors"
                      title="Excluir"
                    >
                      <Trash2 className="w-5 h-5" />
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={7} className="px-6 py-8 text-center text-gray-500">
                  Nenhum condomínio encontrado.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <ConfirmModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onConfirm={confirmarExclusao}
        isLoading={excluindo}
        title="Excluir condomínio"
        message={`Tem certeza de que deseja excluir o condomínio ${condominioParaExcluir?.nome_condominio}? Essa ação não pode ser desfeita.`}
      />

      <RegisterModal 
        isOpen={isRegisterOpen}
        onClose={() => setIsRegisterOpen(false)}
        onSave={handleSaveCondominio}
        initialData={condominioParaEditar}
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