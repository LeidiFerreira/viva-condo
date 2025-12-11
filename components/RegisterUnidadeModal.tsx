"use client";

import { useState, useEffect } from "react";
import { X } from "lucide-react";
import { ICondominio } from "@/services/condominio.service";
import { IUnidade } from "@/services/unidade.service";

interface Props {
  isOpen: boolean;
  onClose: () => void;
  onSave: (data: any) => Promise<void>;
  listaCondominios: ICondominio[];
  initialData?: IUnidade | null; // Dados para edição (opcional)
}

export function RegisterUnidadeModal({ isOpen, onClose, onSave, listaCondominios, initialData }: Props) {
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    identificacao: "",
    bloco: "",
    proprietario: "",
    status: "Vazio",
    id_condominio: "",
  });

  // Efeito para preencher o formulário se for edição
  useEffect(() => {
    if (isOpen) {
      if (initialData) {
        // MODO EDIÇÃO
        setFormData({
          identificacao: initialData.identificacao,
          bloco: initialData.bloco,
          proprietario: initialData.proprietario || "",
          status: initialData.status,
          id_condominio: String(initialData.id_condominio),
        });
      } else {
        // MODO CADASTRO (Novo)
        setFormData({
          identificacao: "",
          bloco: "",
          proprietario: "",
          status: "Vazio",
          // Seleciona o primeiro condomínio da lista por padrão, se houver
          id_condominio: listaCondominios.length > 0 ? String(listaCondominios[0].id_condominio) : "",
        });
      }
    }
  }, [isOpen, initialData, listaCondominios]);

  if (!isOpen) return null;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await onSave({
        ...formData,
        id_condominio: parseInt(formData.id_condominio),
      });
      onClose();
    } catch (error) {
      alert("Erro ao salvar! Verifique os dados.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg shadow-lg w-full max-w-lg">
        {/* Cabeçalho */}
        <div className="flex justify-between items-center p-6 border-b border-gray-100">
          <h2 className="text-xl font-bold text-gray-800">
            {initialData ? "Editar Unidade" : "Cadastrar Unidade"}
          </h2>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
            <X size={24} />
          </button>
        </div>

        {/* Formulário */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Identificação</label>
              <input 
                name="identificacao" 
                required 
                value={formData.identificacao} 
                onChange={handleChange} 
                className="w-full border rounded p-2 outline-none focus:ring-2 focus:ring-blue-500" 
                placeholder="Ex: Apto 101" 
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Bloco/Torre</label>
              <input 
                name="bloco" 
                required 
                value={formData.bloco} 
                onChange={handleChange} 
                className="w-full border rounded p-2 outline-none focus:ring-2 focus:ring-blue-500" 
                placeholder="Ex: Bloco A" 
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Condomínio</label>
            <select 
              name="id_condominio" 
              required 
              value={formData.id_condominio} 
              onChange={handleChange} 
              className="w-full border rounded p-2 outline-none bg-white focus:ring-2 focus:ring-blue-500"
            >
              {listaCondominios.map(c => (
                <option key={c.id_condominio} value={c.id_condominio}>
                  {c.nome_condominio}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Proprietário (Opcional)</label>
            <input 
              name="proprietario" 
              value={formData.proprietario} 
              onChange={handleChange} 
              className="w-full border rounded p-2 outline-none focus:ring-2 focus:ring-blue-500" 
              placeholder="Nome do proprietário" 
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
            <select 
              name="status" 
              value={formData.status} 
              onChange={handleChange} 
              className="w-full border rounded p-2 outline-none bg-white focus:ring-2 focus:ring-blue-500"
            >
              <option value="Vazio">Vazio</option>
              <option value="Ocupado">Ocupado</option>
              <option value="Reforma">Em Reforma</option>
              <option value="Alugado">Alugado</option>
            </select>
          </div>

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