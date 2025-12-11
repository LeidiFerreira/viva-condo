"use client";

import { useEffect, useState } from "react";
import { Search, UserPlus, Trash2, ShieldCheck, Edit } from "lucide-react"; // Importe Edit
import { IUsuario } from "@/services/usuario.service";
import { RegisterUsuarioModal } from "@/components/RegisterUsuarioModal";
import { ConfirmModal } from "@/components/ConfirmModal";

export default function UsuariosPage() {
  const [usuarios, setUsuarios] = useState<IUsuario[]>([]);
  const [loading, setLoading] = useState(true);
  const [busca, setBusca] = useState("");
  
  // Modais
  const [isRegisterOpen, setIsRegisterOpen] = useState(false);
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  
  const [usuarioParaExcluir, setUsuarioParaExcluir] = useState<IUsuario | null>(null);
  const [usuarioParaEditar, setUsuarioParaEditar] = useState<IUsuario | null>(null); // NOVO
  
  const [toast, setToast] = useState<{ msg: string; type: 'success' | 'error' } | null>(null);

  const fetchUsuarios = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/usuarios");
      if (res.ok) {
        setUsuarios(await res.json());
      } else {
        throw new Error("Erro ao buscar");
      }
    } catch (error) {
      console.error(error);
      setToast({ msg: "Erro ao carregar usuários.", type: "error" });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsuarios();
  }, []);

  const dadosFiltrados = usuarios.filter(u => 
    u.nome.toLowerCase().includes(busca.toLowerCase()) ||
    u.email.toLowerCase().includes(busca.toLowerCase()) ||
    u.perfil.toLowerCase().includes(busca.toLowerCase())
  );

  // Lógica inteligente para salvar (Criar ou Editar)
  const handleSave = async (dados: any) => {
    try {
      let res;
      
      if (usuarioParaEditar) {
        // MODO EDIÇÃO (PUT)
        res = await fetch(`/api/usuarios/${usuarioParaEditar.id_usuario}`, {
          method: "PUT",
          body: JSON.stringify(dados),
          headers: { "Content-Type": "application/json" }
        });
      } else {
        // MODO CRIAÇÃO (POST)
        res = await fetch("/api/usuarios", {
          method: "POST",
          body: JSON.stringify(dados),
          headers: { "Content-Type": "application/json" }
        });
      }

      if (res.ok) {
        setToast({ 
          msg: usuarioParaEditar ? "Usuário atualizado!" : "Usuário criado!", 
          type: "success" 
        });
        fetchUsuarios();
      } else {
        throw new Error();
      }
    } catch (e) {
      setToast({ msg: "Erro ao salvar.", type: "error" });
    } finally {
      setTimeout(() => setToast(null), 3000);
    }
  };

  const handleDelete = async () => {
    if (!usuarioParaExcluir) return;
    try {
      const res = await fetch(`/api/usuarios/${usuarioParaExcluir.id_usuario}`, { method: "DELETE" });
      if (res.ok) {
        setUsuarios(prev => prev.filter(u => u.id_usuario !== usuarioParaExcluir.id_usuario));
        setToast({ msg: "Usuário excluído.", type: "success" });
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

  const getStatusColor = (status: string) => {
    return status === 'Ativo' ? 'text-green-600 bg-green-50' : 'text-red-600 bg-red-50';
  };

  return (
    <div className="p-8 ml-64 bg-gray-50 min-h-screen font-sans text-gray-900 relative">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-gray-800 flex items-center gap-2">
          <ShieldCheck className="text-blue-600" /> Usuários do Sistema
        </h1>
        <button 
          onClick={() => { setUsuarioParaEditar(null); setIsRegisterOpen(true); }}
          className="bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-4 rounded-lg shadow transition-colors flex items-center gap-2"
        >
          <UserPlus size={18} /> Novo Usuário
        </button>
      </div>

      <div className="bg-white rounded-lg shadow overflow-hidden border border-gray-200">
        <div className="p-4 border-b border-gray-100 bg-white">
          <div className="relative max-w-md">
            <Search className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
            <input 
              type="text" 
              placeholder="Buscar por nome, email ou perfil..." 
              className="pl-9 pr-4 py-2 border rounded-md w-full outline-none focus:ring-2 focus:ring-blue-500"
              value={busca} 
              onChange={e => setBusca(e.target.value)} 
            />
          </div>
        </div>

        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-bold text-gray-500 uppercase">Nome</th>
              <th className="px-6 py-3 text-left text-xs font-bold text-gray-500 uppercase">Email</th>
              <th className="px-6 py-3 text-left text-xs font-bold text-gray-500 uppercase">Perfil</th>
              <th className="px-6 py-3 text-left text-xs font-bold text-gray-500 uppercase">Status</th>
              <th className="px-6 py-3 text-right text-xs font-bold text-gray-500 uppercase">Ação</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200 bg-white">
            {loading ? (
              <tr><td colSpan={5} className="text-center py-8 text-gray-500">Carregando...</td></tr>
            ) : dadosFiltrados.length > 0 ? (
              dadosFiltrados.map((item) => (
                <tr key={item.id_usuario} className="hover:bg-gray-50">
                  <td className="px-6 py-4 font-medium text-gray-900">{item.nome}</td>
                  <td className="px-6 py-4 text-gray-500">{item.email}</td>
                  <td className="px-6 py-4 text-gray-500">{item.perfil}</td>
                  <td className="px-6 py-4">
                    <span className={`px-2 py-1 rounded-full text-xs font-bold ${getStatusColor(item.status)}`}>
                      {item.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right flex justify-end gap-2">
                    {/* Botão EDITAR */}
                    <button 
                      onClick={() => { setUsuarioParaEditar(item); setIsRegisterOpen(true); }} 
                      className="text-gray-400 hover:text-blue-600 transition-colors"
                      title="Editar"
                    >
                      <Edit size={18} />
                    </button>

                    {/* Botão EXCLUIR */}
                    <button 
                      onClick={() => { setUsuarioParaExcluir(item); setIsDeleteOpen(true); }} 
                      className="text-gray-400 hover:text-red-600 transition-colors"
                      title="Excluir"
                    >
                      <Trash2 size={18} />
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr><td colSpan={5} className="text-center py-8 text-gray-500">Nenhum usuário encontrado.</td></tr>
            )}
          </tbody>
        </table>
      </div>

      <RegisterUsuarioModal 
        isOpen={isRegisterOpen} 
        onClose={() => setIsRegisterOpen(false)} 
        onSave={handleSave}
        initialData={usuarioParaEditar} // Passa dados para edição
      />

      <ConfirmModal 
        isOpen={isDeleteOpen} 
        onClose={() => setIsDeleteOpen(false)} 
        onConfirm={handleDelete} 
        title="Excluir Usuário" 
        message={`Tem certeza que deseja excluir ${usuarioParaExcluir?.nome}?`} 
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