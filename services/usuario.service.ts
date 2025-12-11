import { createClient } from "@/utils/supabase/client";

export interface IUsuario {
  id_usuario: number;
  nome: string;
  email: string;
  perfil: string;
  status: string;
  data_cadastro?: string;
}

// 1. LISTAR
export const getUsuarios = async (): Promise<IUsuario[]> => {
  const supabase = createClient();
  const { data, error } = await supabase
    .from("usuarios")
    .select("*")
    .order("nome", { ascending: true });

  if (error) throw new Error(error.message);
  return data || [];
};

// 2. CRIAR
export const createUsuario = async (usuario: Omit<IUsuario, 'id_usuario'>): Promise<void> => {
  const supabase = createClient();
  
  // Cria o utilizador na tabela 'usuarios' do sistema
  const { error } = await supabase.from("usuarios").insert([usuario]);
  
  if (error) throw new Error(error.message);
};

// 3. DELETAR
export const deleteUsuario = async (id: number): Promise<void> => {
  const supabase = createClient();
  const { error } = await supabase.from("usuarios").delete().eq("id_usuario", id);
  if (error) throw new Error(error.message);
};

// 4. ATUALIZAR (NOVO)
export const updateUsuario = async (id: number, usuario: Partial<IUsuario>): Promise<void> => {
  const supabase = createClient();
  const { error } = await supabase
    .from("usuarios")
    .update(usuario)
    .eq("id_usuario", id);

  if (error) throw new Error(error.message);
};