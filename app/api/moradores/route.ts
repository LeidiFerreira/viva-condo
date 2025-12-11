import { NextResponse } from "next/server";
import { getMoradores, createMorador } from "@/services/morador.service";

// Rota GET: Busca a lista de moradores
export async function GET() {
  try {
    const data = await getMoradores();
    
    // Retorna os dados em formato JSON para o frontend
    return NextResponse.json(data);
  } catch (error: any) {
    console.error("Erro no GET Moradores:", error);
    return NextResponse.json(
      { error: error.message || "Erro ao buscar moradores" }, 
      { status: 500 }
    );
  }
}

// Rota POST: Cria um novo morador
export async function POST(request: Request) {
  try {
    const body = await request.json(); // Recebe os dados do formulário
    await createMorador(body); // Chama o serviço para salvar no Supabase
    
    return NextResponse.json({ message: "Criado com sucesso" }, { status: 201 });
  } catch (error: any) {
    console.error("Erro no POST Moradores:", error);
    return NextResponse.json(
      { error: error.message || "Erro ao criar morador" }, 
      { status: 500 }
    );
  }
}