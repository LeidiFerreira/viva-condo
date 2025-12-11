import { createClient } from "@/utils/supabase/client";

export interface IDocumento {
  id: number;
  nome: string;
  url: string;
  tamanho: string;
  data_upload: string;
}

// 1. LISTAR DOCUMENTOS
export const getDocumentos = async (): Promise<IDocumento[]> => {
  const supabase = createClient();
  const { data, error } = await supabase
    .from("documentos")
    .select("*")
    .order("data_upload", { ascending: false });

  if (error) throw new Error(error.message);
  return data || [];
};

// 2. FAZER UPLOAD (Salva no Storage + Banco)
export const uploadDocumento = async (file: File): Promise<void> => {
  const supabase = createClient();
  
  // A. Upload para o Storage 'documentos'
  // Gera um nome único: data-nome.pdf
  const fileName = `${Date.now()}-${file.name}`;
  const { data: storageData, error: storageError } = await supabase.storage
    .from("documentos")
    .upload(fileName, file);

  if (storageError) throw new Error("Erro no upload do arquivo: " + storageError.message);

  // B. Pegar a URL Pública
  const { data: { publicUrl } } = supabase.storage
    .from("documentos")
    .getPublicUrl(fileName);

  // C. Calcular tamanho formatado (ex: 2.5 MB)
  const sizeMB = (file.size / (1024 * 1024)).toFixed(2);
  const tamanhoFormatado = sizeMB === "0.00" ? `${(file.size / 1024).toFixed(0)} KB` : `${sizeMB} MB`;

  // D. Salvar metadados no Banco
  const { error: dbError } = await supabase
    .from("documentos")
    .insert([{
      nome: file.name,
      url: publicUrl,
      tamanho: tamanhoFormatado
    }]);

  if (dbError) throw new Error("Erro ao salvar no banco: " + dbError.message);
};

// 3. DELETAR DOCUMENTO
export const deleteDocumento = async (id: number, url: string): Promise<void> => {
  const supabase = createClient();

  // A. Remover do Banco
  const { error: dbError } = await supabase.from("documentos").delete().eq("id", id);
  if (dbError) throw new Error(dbError.message);

  // B. Remover do Storage (Extrai o nome do arquivo da URL)
  // Ex URL: .../documentos/123-arquivo.pdf -> pega "123-arquivo.pdf"
  const fileName = url.split("/").pop();
  if (fileName) {
    await supabase.storage.from("documentos").remove([fileName]);
  }
};