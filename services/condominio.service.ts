import { createClient } from "@/utils/supabase/client";

// Definição do formato dos dados
export interface ICondominio {
  id_condominio: number;
  nome_condominio: string;
  endereco_condominio: string;
  cidade_condominio: string;
  uf_condominio: string;
  tipo_condominio: string;
}

// 1. Buscar todos (GET)
export const getCondominios = async (): Promise<ICondominio[]> => {
  const supabase = createClient();
  const { data, error } = await supabase
    .from("condominio")
    .select("*")
    .order("id_condominio", { ascending: true });

  if (error) throw new Error(error.message);
  return data || [];
};

// 2. Deletar (DELETE)
export const deleteCondominio = async (id: number): Promise<void> => {
  const supabase = createClient();
  const { error } = await supabase
    .from("condominio")
    .delete()
    .eq("id_condominio", id);

  if (error) throw new Error(error.message);
};

// 3. Criar (POST) - Esta é a função nova necessária para o botão funcionar
export const createCondominio = async (condominio: Omit<ICondominio, 'id_condominio'>): Promise<void> => {
  const supabase = createClient();
  const { error } = await supabase
    .from("condominio")
    .insert([condominio]);

  if (error) throw new Error(error.message);
};

export const updateCondominio = async (id: number, condominio: Partial<ICondominio>): Promise<void> => {
  const supabase = createClient();
  const { error } = await supabase
    .from("condominio")
    .update(condominio)
    .eq("id_condominio", id);

  if (error) throw new Error(error.message);
};


