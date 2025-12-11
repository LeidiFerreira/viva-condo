"use client";

import { useState, useEffect } from "react";
import { X } from "lucide-react";
import { ICondominio } from "@/services/condominio.service";
import { IMorador } from "@/services/morador.service"; // Importamos a interface IMorador

interface RegisterMoradorModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (data: any) => Promise<void>;
  listaCondominios: ICondominio[];
  initialData?: IMorador | null; // Adicionado para suportar edição
}

export function RegisterMoradorModal({ isOpen, onClose, onSave, listaCondominios, initialData }: RegisterMoradorModalProps) {
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    nome: "",
    contato: "",
    id_condominio: "",
    unidade: "",
    tipo: "Proprietário",
  });

  // Efeito para preencher ou limpar o formulário
  useEffect(() => {
    if (isOpen) {
      if (initialData) {
        // MODO EDIÇÃO: Preenche com os dados existentes
        setFormData({
          nome: initialData.nome,
          contato: initialData.contato,
          id_condominio: String(initialData.id_condominio),
          unidade: initialData.unidade,
          tipo: initialData.tipo,
        });
      } else {
        // MODO CADASTRO: Limpa ou define padrão
        setFormData({
          nome: "",
          contato: "",
          // Pega o ID do primeiro condomínio da lista se existir, senão vazio
          id_condominio: listaCondominios.length > 0 ? String(listaCondominios[0].id_condominio) : "",
          unidade: "",
          tipo: "Proprietário",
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
      // Converte o ID para número antes de salvar
      await onSave({
        ...formData,
        id_condominio: parseInt(formData.id_condominio)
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
        <div className="flex justify-between items-center p-6 border-b border-gray-100">
          <h2 className="text-xl font-bold text-gray-800">
            {initialData ? "Editar Morador" : "Cadastrar Morador"}
          </h2>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
            <X size={24} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Nome Completo</label>
            <input name="nome" required value={formData.nome} onChange={handleChange} className="w-full border rounded p-2 outline-none focus:ring-2 focus:ring-blue-500" placeholder="Ex: João Silva" />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Contato</label>
            <input name="contato" required value={formData.contato} onChange={handleChange} className="w-full border rounded p-2 outline-none focus:ring-2 focus:ring-blue-500" />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Condomínio</label>
              <select name="id_condominio" required value={formData.id_condominio} onChange={handleChange} className="w-full border rounded p-2 outline-none bg-white">
                <option value="">Selecione...</option>
                {listaCondominios.map(c => (
                  <option key={c.id_condominio} value={c.id_condominio}>
                    {c.nome_condominio}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Unidade</label>
              <input name="unidade" required value={formData.unidade} onChange={handleChange} className="w-full border rounded p-2 outline-none" />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Tipo</label>
            <select name="tipo" value={formData.tipo} onChange={handleChange} className="w-full border rounded p-2 outline-none bg-white">
              <option value="Proprietário">Proprietário</option>
              <option value="Inquilino">Inquilino</option>
              <option value="Visitante">Visitante</option>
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