import { NextResponse } from "next/server";
import { deleteMorador, updateMorador } from "@/services/morador.service"; // Importe updateMorador

// Rota DELETE: Exclui um morador pelo ID
export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    // Em versões recentes do Next.js, params é uma Promise e deve ser aguardada
    const { id } = await params;
    const idNumber = parseInt(id);

    console.log(`🗑️ Tentando excluir Morador ID: ${idNumber}`);

    // Chama o serviço para deletar no Supabase
    await deleteMorador(idNumber);
    
    return NextResponse.json({ message: "Excluído com sucesso" });
  } catch (error: any) {
    console.error("❌ Erro ao excluir morador:", error.message);
    return NextResponse.json(
      { error: error.message || "Erro ao excluir morador" }, 
      { status: 500 }
    );
  }
}

// Rota PUT: Atualiza um morador pelo ID (Novo - Para Editar)
export async function PUT(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const idNumber = parseInt(id);
    
    const body = await request.json(); // Recebe os dados atualizados do frontend
    console.log(`✏️ Atualizando Morador ID: ${idNumber}`, body);

    // Chama o serviço para atualizar no Supabase
    await updateMorador(idNumber, body);
    
    return NextResponse.json({ message: "Atualizado com sucesso" });
  } catch (error: any) {
    console.error("❌ Erro ao atualizar morador:", error.message);
    return NextResponse.json(
      { error: error.message || "Erro ao atualizar morador" }, 
      { status: 500 }
    );
  }
}