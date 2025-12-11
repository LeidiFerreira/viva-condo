import { NextResponse } from "next/server";
import { deleteUsuario, updateUsuario } from "@/services/usuario.service";

// Rota DELETE: Exclui um usuário pelo ID
export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    // Em versões recentes do Next.js, params é uma Promise e deve ser aguardada
    const { id } = await params;
    const idNumber = parseInt(id);

    console.log(`🗑️ Tentando excluir Usuário ID: ${idNumber}`);

    // Chama o serviço para deletar no Supabase
    await deleteUsuario(idNumber);
    
    return NextResponse.json({ message: "Excluído com sucesso" });
  } catch (error: any) {
    console.error("❌ Erro ao excluir usuário:", error.message);
    return NextResponse.json(
      { error: error.message || "Erro ao excluir usuário" }, 
      { status: 500 }
    );
  }
}

// Rota PUT: Atualiza um usuário pelo ID
export async function PUT(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const idNumber = parseInt(id);
    
    const body = await request.json(); // Recebe os dados atualizados do frontend
    console.log(`✏️ Atualizando Usuário ID: ${idNumber}`, body);

    // Chama o serviço para atualizar no Supabase
    await updateUsuario(idNumber, body);
    
    return NextResponse.json({ message: "Atualizado com sucesso" });
  } catch (error: any) {
    console.error("❌ Erro ao atualizar usuário:", error.message);
    return NextResponse.json(
      { error: error.message || "Erro ao atualizar usuário" }, 
      { status: 500 }
    );
  }
}