import { NextResponse } from "next/server";
import { getUnidades, createUnidade } from "@/services/unidade.service";

// Rota GET: Busca a lista de unidades
export async function GET() {
  try {
    const data = await getUnidades();
    
    // Retorna os dados em formato JSON para o frontend
    return NextResponse.json(data);
  } catch (error: any) {
    console.error("Erro no GET Unidades:", error);
    return NextResponse.json(
      { error: error.message || "Erro ao buscar unidades" }, 
      { status: 500 }
    );
  }
}

// Rota POST: Cria uma nova unidade
export async function POST(request: Request) {
  try {
    const body = await request.json(); // Recebe os dados do formulário
    await createUnidade(body); // Chama o serviço para salvar no Supabase
    
    return NextResponse.json({ message: "Criado com sucesso" }, { status: 201 });
  } catch (error: any) {
    console.error("Erro no POST Unidades:", error);
    return NextResponse.json(
      { error: error.message || "Erro ao criar unidade" }, 
      { status: 500 }
    );
  }
}