import { createClient } from "@/utils/supabase/client";

// Interface define o formato do Morador
// Note que incluímos 'condominio' como opcional para quando fizermos o JOIN
export interface IMorador {
  id_morador: number;
  nome: string;
  contato: string;
  unidade: string;
  tipo: string;
  id_condominio: number; // Chave estrangeira (ID)
  condominio?: {         // Objeto trazido pelo JOIN (Nome)
    nome_condominio: string;
  }; 
}

// 1. LISTAR MORADORES
// Busca todos os moradores e "junta" com a tabela de condomínios para trazer o nome
export const getMoradores = async (): Promise<IMorador[]> => {
  const supabase = createClient();
  const { data, error } = await supabase
    .from("moradores")
    .select(`
      *,
      condominio (
        nome_condominio
      )
    `)
    .order("id_morador", { ascending: true });

  if (error) {
    throw new Error(error.message);
  }

  return data || [];
};

// 2. CRIAR MORADOR
// Recebe os dados (exceto ID) e salva no banco
export const createMorador = async (morador: Omit<IMorador, 'id_morador' | 'condominio'>): Promise<void> => {
  const supabase = createClient();
  const { error } = await supabase
    .from("moradores")
    .insert([morador]);

  if (error) {
    throw new Error(error.message);
  }
};

// 3. DELETAR MORADOR
export const deleteMorador = async (id: number): Promise<void> => {
  const supabase = createClient();
  const { error } = await supabase
    .from("moradores")
    .delete()
    .eq("id_morador", id);

  if (error) {
    throw new Error(error.message);
  }
};

// 4. ATUALIZAR MORADOR (Novo)
export const updateMorador = async (id: number, morador: Partial<IMorador>): Promise<void> => {
  const supabase = createClient();
  const { error } = await supabase
    .from("moradores")
    .update(morador)
    .eq("id_morador", id);

  if (error) {
    throw new Error(error.message);
  }
};