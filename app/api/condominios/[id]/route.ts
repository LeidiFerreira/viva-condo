import { NextResponse } from "next/server";
import { deleteCondominio, updateCondominio } from "@/services/condominio.service";

// Rota DELETE (Excluir)
export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const idNumber = parseInt(id);
    console.log(`🗑️ Tentando excluir ID: ${idNumber}`);

    await deleteCondominio(idNumber);
    
    return NextResponse.json({ message: "Excluído com sucesso" });
  } catch (error: any) {
    console.error("❌ Erro ao excluir:", error.message);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

// Rota PUT (Editar/Atualizar) - Verifique se você tinha essa parte!
export async function PUT(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const idNumber = parseInt(id);
    
    const body = await request.json(); // Recebe os dados novos do formulário
    console.log(`✏️ Tentando atualizar ID: ${idNumber}`, body);

    await updateCondominio(idNumber, body);
    
    return NextResponse.json({ message: "Atualizado com sucesso" });
  } catch (error: any) {
    console.error("❌ Erro ao atualizar:", error.message);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}