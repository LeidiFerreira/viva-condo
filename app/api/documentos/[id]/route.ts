import { NextResponse } from "next/server";
import { deleteDocumento } from "@/services/documento.service";

export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    // Opcional: Para deletar do storage, precisaríamos receber a URL no body ou buscar antes.
    // Para simplificar, vamos passar uma string vazia se não buscarmos, mas o ideal é buscar.
    // Vamos assumir que deletamos apenas do banco por enquanto ou passar a URL via query param.
    // Melhor abordagem simplificada: Deletar apenas o registro do banco se não tivermos a URL fácil.
    // Mas vamos tentar pegar a URL do body para fazer certo.
    
    const body = await request.json().catch(() => ({})); // Tenta ler body, se falhar usa vazio
    const url = body.url || "";

    await deleteDocumento(parseInt(id), url);
    
    return NextResponse.json({ message: "Deletado" });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}