import { NextResponse } from "next/server";
import { getCondominios, createCondominio } from "@/services/condominio.service";

// Rota GET: Busca a lista
export async function GET() {
  try {
    const data = await getCondominios();
    
    // O ERRO ESTAVA AQUI: Se não tiver este return, o front recebe vazio
    return NextResponse.json(data);
  } catch (error) {
    console.error("Erro no GET:", error);
    return NextResponse.json(
      { error: "Erro ao buscar condomínios" }, 
      { status: 500 }
    );
  }
}

// Rota POST: Cria um novo
export async function POST(request: Request) {
  try {
    const body = await request.json();
    await createCondominio(body);
    
    return NextResponse.json({ message: "Criado com sucesso" }, { status: 201 });
  } catch (error) {
    console.error("Erro no POST:", error);
    return NextResponse.json(
      { error: "Erro ao criar condomínio" }, 
      { status: 500 }
    );
  }
}