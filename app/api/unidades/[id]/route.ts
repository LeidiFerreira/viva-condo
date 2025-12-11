import { NextResponse } from "next/server";
import { deleteUnidade, updateUnidade } from "@/services/unidade.service";

// Rota DELETE: Exclui uma unidade pelo ID
export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const idNumber = parseInt(id);

    console.log(`🗑️ Tentando excluir Unidade ID: ${idNumber}`);

    await deleteUnidade(idNumber);
    
    return NextResponse.json({ message: "Deletado com sucesso" });
  } catch (error: any) {
    console.error("❌ Erro ao excluir unidade:", error.message);
    return NextResponse.json(
      { error: error.message || "Erro ao excluir unidade" }, 
      { status: 500 }
    );
  }
}

// Rota PUT: Atualiza uma unidade pelo ID
export async function PUT(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const idNumber = parseInt(id);
    
    const body = await request.json(); // Recebe os dados atualizados
    console.log(`✏️ Atualizando Unidade ID: ${idNumber}`, body);

    await updateUnidade(idNumber, body);
    
    return NextResponse.json({ message: "Atualizado com sucesso" });
  } catch (error: any) {
    console.error("❌ Erro ao atualizar unidade:", error.message);
    return NextResponse.json(
      { error: error.message || "Erro ao atualizar unidade" }, 
      { status: 500 }
    );
  }
}