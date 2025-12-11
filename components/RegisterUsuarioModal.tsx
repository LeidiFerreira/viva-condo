"use client";

import { useState, useEffect } from "react";
import { X } from "lucide-react";
import { IUsuario } from "@/services/usuario.service"; // Importe a interface do serviço

interface Props {
  isOpen: boolean;
  onClose: () => void;
  onSave: (data: any) => Promise<void>;
  initialData?: IUsuario | null; // Dados para edição (opcional)
}

export function RegisterUsuarioModal({ isOpen, onClose, onSave, initialData }: Props) {
  const [loading, setLoading] = useState(false);
  
  // Estado do formulário
  const [formData, setFormData] = useState({
    nome: "",
    email: "",
    perfil: "Porteiro",
    status: "Ativo",
  });

  // Efeito: Quando o modal abre, decide se preenche com dados ou limpa
  useEffect(() => {
    if (isOpen) {
      if (initialData) {
        // MODO EDIÇÃO: Preenche com os dados que vieram do banco
        setFormData({
          nome: initialData.nome,
          email: initialData.email,
          perfil: initialData.perfil,
          status: initialData.status,
        });
      } else {
        // MODO CADASTRO: Reseta para o padrão
        setFormData({ 
          nome: "", 
          email: "", 
          perfil: "Porteiro", 
          status: "Ativo" 
        });
      }
    }
  }, [isOpen, initialData]);

  // Se não estiver aberto, não renderiza nada (null)
  if (!isOpen) return null;

  // Atualiza o estado conforme o usuário digita
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Envia os dados ao salvar
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await onSave(formData); // Chama a função do pai (page.tsx)
      onClose(); // Fecha o modal
    } catch (error) {
      alert("Erro ao salvar! Verifique os dados.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg shadow-lg w-full max-w-md">
        
        {/* Cabeçalho do Modal */}
        <div className="flex justify-between items-center p-6 border-b border-gray-100">
          <h2 className="text-xl font-bold text-gray-800">
            {initialData ? "Editar Usuário" : "Novo Usuário"}
          </h2>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
            <X size={24} />
          </button>
        </div>

        {/* Formulário */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          
          {/* Campo Nome */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Nome Completo</label>
            <input 
              name="nome" 
              required 
              value={formData.nome} 
              onChange={handleChange} 
              className="w-full border rounded p-2 outline-none focus:ring-2 focus:ring-blue-500" 
              placeholder="Ex: Maria Silva" 
            />
          </div>

          {/* Campo E-mail */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">E-mail</label>
            <input 
              name="email" 
              type="email"
              required 
              value={formData.email} 
              onChange={handleChange} 
              // Dica: Em alguns sistemas, não permitimos mudar e-mail na edição. 
              // Se quiser travar, adicione: disabled={!!initialData}
              className="w-full border rounded p-2 outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-gray-100" 
              placeholder="maria@condo.com" 
            />
          </div>

          {/* Campo Perfil */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Perfil</label>
            <select 
              name="perfil" 
              value={formData.perfil} 
              onChange={handleChange} 
              className="w-full border rounded p-2 outline-none bg-white focus:ring-2 focus:ring-blue-500"
            >
              <option value="Administrador">Administrador</option>
              <option value="Porteiro">Porteiro</option>
              <option value="Zelador">Zelador</option>
              <option value="Gerente">Gerente</option>
              <option value="Morador">Morador</option>
            </select>
          </div>

          {/* Campo Status */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
            <select 
              name="status" 
              value={formData.status} 
              onChange={handleChange} 
              className="w-full border rounded p-2 outline-none bg-white focus:ring-2 focus:ring-blue-500"
            >
              <option value="Ativo">Ativo</option>
              <option value="Inativo">Inativo</option>
            </select>
          </div>

          {/* Botões de Ação */}
          <div className="flex justify-end gap-3 pt-4">
            <button 
              type="button" 
              onClick={onClose} 
              className="px-4 py-2 text-gray-600 border rounded hover:bg-gray-50 transition-colors"
            >
              Cancelar
            </button>
            <button 
              type="submit" 
              disabled={loading} 
              className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 font-medium transition-colors disabled:opacity-70"
            >
              {loading ? "Salvando..." : "Salvar"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}