"use client";

import { useEffect, useState } from "react";
import { X } from "lucide-react";
import { ICondominio } from "@/services/condominio.service";

interface RegisterModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (data: any) => Promise<void>;
  initialData?: ICondominio | null; // Novo: Recebe dados para editar
}

export function RegisterModal({ isOpen, onClose, onSave, initialData }: RegisterModalProps) {
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    nome_condominio: "",
    endereco_condominio: "",
    cidade_condominio: "",
    uf_condominio: "",
    tipo_condominio: "Residencial",
  });

  // Efeito Mágico: Quando o modal abre, se tiver dados iniciais, preenche o form
  useEffect(() => {
    if (initialData) {
      setFormData({
        nome_condominio: initialData.nome_condominio,
        endereco_condominio: initialData.endereco_condominio,
        cidade_condominio: initialData.cidade_condominio,
        uf_condominio: initialData.uf_condominio,
        tipo_condominio: initialData.tipo_condominio,
      });
    } else {
      // Se não tiver dados (Cadastro novo), limpa o form
      setFormData({
        nome_condominio: "",
        endereco_condominio: "",
        cidade_condominio: "",
        uf_condominio: "",
        tipo_condominio: "Residencial",
      });
    }
  }, [isOpen, initialData]);

  if (!isOpen) return null;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await onSave(formData);
      onClose();
    } catch (error) {
      alert("Erro ao salvar!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg shadow-lg w-full max-w-lg">
        <div className="flex justify-between items-center p-6 border-b border-gray-100">
          {/* Título dinâmico */}
          <h2 className="text-xl font-bold text-gray-800">
            {initialData ? "Editar Condomínio" : "Cadastrar Condomínio"}
          </h2>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
            <X size={24} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Nome</label>
            <input name="nome_condominio" required value={formData.nome_condominio} onChange={handleChange} className="w-full border rounded p-2 focus:ring-2 focus:ring-blue-500 outline-none" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Endereço</label>
            <input name="endereco_condominio" required value={formData.endereco_condominio} onChange={handleChange} className="w-full border rounded p-2 focus:ring-2 focus:ring-blue-500 outline-none" />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Cidade</label>
              <input name="cidade_condominio" required value={formData.cidade_condominio} onChange={handleChange} className="w-full border rounded p-2 focus:ring-2 focus:ring-blue-500 outline-none" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">UF</label>
              <input name="uf_condominio" required maxLength={2} value={formData.uf_condominio} onChange={handleChange} className="w-full border rounded p-2 focus:ring-2 focus:ring-blue-500 outline-none" />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Tipo</label>
            <select name="tipo_condominio" value={formData.tipo_condominio} onChange={handleChange} className="w-full border rounded p-2 focus:ring-2 focus:ring-blue-500 outline-none bg-white">
              <option value="Residencial">Residencial</option>
              <option value="Comercial">Comercial</option>
              <option value="Misto">Misto</option>
            </select>
          </div>
          <div className="flex justify-end gap-3 pt-4">
            <button type="button" onClick={onClose} className="px-4 py-2 text-gray-600 border rounded hover:bg-gray-50">Cancelar</button>
            <button type="submit" disabled={loading} className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 font-medium">
              {loading ? "Salvando..." : "Salvar"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}