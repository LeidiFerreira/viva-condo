"use client";

import { useEffect, useState, useRef } from "react";
import { FileText, Download, Upload, Trash2, Loader2 } from "lucide-react";
import { IDocumento } from "@/services/documento.service";

export default function DocumentosPage() {
  const [docs, setDocs] = useState<IDocumento[]>([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Função para buscar a lista de documentos
  const fetchDocs = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/documentos");
      if (res.ok) {
        setDocs(await res.json());
      } else {
        console.error("Falha ao buscar documentos");
      }
    } catch (error) {
      console.error("Erro ao buscar docs", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDocs();
  }, []);

  // Função para lidar com a seleção e upload do arquivo
  const handleFileSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files || e.target.files.length === 0) return;

    const file = e.target.files[0];
    setUploading(true);

    try {
      const formData = new FormData();
      formData.append("file", file);

      const res = await fetch("/api/documentos", {
        method: "POST",
        body: formData,
      });

      if (res.ok) {
        alert("Upload concluído com sucesso!");
        fetchDocs(); // Atualiza a lista após o upload
      } else {
        const errorData = await res.json();
        throw new Error(errorData.error || "Falha no upload");
      }
    } catch (error: any) {
      alert(`Erro ao enviar arquivo: ${error.message}`);
    } finally {
      setUploading(false);
      // Limpa o input para permitir enviar o mesmo arquivo novamente se necessário
      if (fileInputRef.current) fileInputRef.current.value = ""; 
    }
  };

  // Função para excluir um documento
  const handleDelete = async (doc: IDocumento) => {
    if (!confirm(`Tem certeza que deseja excluir o documento "${doc.nome}"?`)) return;

    try {
      const res = await fetch(`/api/documentos/${doc.id}`, {
        method: "DELETE",
        body: JSON.stringify({ url: doc.url }), // Envia a URL para apagar também do Storage
        headers: { "Content-Type": "application/json" }
      });

      if (res.ok) {
        // Atualização otimista da interface
        setDocs(prev => prev.filter(d => d.id !== doc.id));
      } else {
        const errorData = await res.json();
        throw new Error(errorData.error || "Erro ao excluir");
      }
    } catch (error: any) {
      alert(`Erro ao excluir: ${error.message}`);
    }
  };

  return (
    <div className="p-8 ml-64 bg-gray-50 min-h-screen font-sans text-gray-900">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-gray-800">Documentos</h1>
        
        <div className="flex gap-2">
          {/* Input de arquivo oculto */}
          <input 
            type="file" 
            ref={fileInputRef} 
            className="hidden" 
            onChange={handleFileSelect} 
            // Aceita tipos comuns de documentos e imagens
            accept=".pdf,.doc,.docx,.xls,.xlsx,.ppt,.pptx,.txt,.png,.jpg,.jpeg" 
          />
          
          <button 
            onClick={() => fileInputRef.current?.click()}
            disabled={uploading}
            className="bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-4 rounded-lg shadow flex items-center gap-2 disabled:opacity-50 transition-colors"
          >
            {uploading ? <Loader2 className="animate-spin" size={18} /> : <Upload size={18} />}
            {uploading ? "Enviando..." : "Novo Documento"}
          </button>
        </div>
      </div>
      
      <div className="bg-white rounded-lg shadow p-6 border border-gray-200">
        {loading ? (
          <p className="text-gray-500 text-center py-8">Carregando documentos...</p>
        ) : docs.length === 0 ? (
          <div className="text-center py-10 text-gray-400">
            <FileText size={48} className="mx-auto mb-3 opacity-20" />
            <p>Nenhum documento encontrado.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {docs.map((doc) => (
              <div key={doc.id} className="border border-gray-100 rounded-lg p-4 hover:shadow-md transition-shadow flex items-start gap-3 group relative">
                <div className="p-3 bg-blue-50 text-blue-600 rounded-lg">
                  <FileText size={24} />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-gray-800 truncate" title={doc.nome}>{doc.nome}</p>
                  <p className="text-xs text-gray-500 mt-1">
                    {doc.tamanho} • {new Date(doc.data_upload).toLocaleDateString()}
                  </p>
                  
                  <div className="flex gap-3 mt-3">
                    <a 
                      href={doc.url} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="text-blue-600 text-xs font-semibold flex items-center gap-1 hover:underline"
                    >
                      <Download size={12} /> Baixar
                    </a>
                    
                    {/* Botão de Excluir */}
                    <button 
                      onClick={() => handleDelete(doc)}
                      className="text-red-400 text-xs font-semibold flex items-center gap-1 hover:text-red-600 ml-auto"
                    >
                      <Trash2 size={12} /> Excluir
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}