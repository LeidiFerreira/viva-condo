import { createClient } from "@/utils/supabase/client";

export interface IUnidade {
  id_unidade: number;
  identificacao: string;
  bloco: string;
  proprietario: string; // Nome do proprietário
  status: string;       // Status da unidade
  id_condominio: number;
  condominio?: {
    nome_condominio: string;
  };
}

// 1. LISTAR
export const getUnidades = async (): Promise<IUnidade[]> => {
  const supabase = createClient();
  const { data, error } = await supabase
    .from("unidades")
    .select(`
      *,
      condominio (
        nome_condominio
      )
    `)
    .order("id_unidade", { ascending: true });

  if (error) throw new Error(error.message);
  return data || [];
};

// 2. CRIAR
export const createUnidade = async (unidade: Omit<IUnidade, 'id_unidade' | 'condominio'>): Promise<void> => {
  const supabase = createClient();
  const { error } = await supabase.from("unidades").insert([unidade]);
  if (error) throw new Error(error.message);
};

// 3. ATUALIZAR
export const updateUnidade = async (id: number, unidade: Partial<IUnidade>): Promise<void> => {
  const supabase = createClient();
  const { error } = await supabase.from("unidades").update(unidade).eq("id_unidade", id);
  if (error) throw new Error(error.message);
};

// 4. DELETAR
export const deleteUnidade = async (id: number): Promise<void> => {
  const supabase = createClient();
  const { error } = await supabase.from("unidades").delete().eq("id_unidade", id);
  if (error) throw new Error(error.message);
};