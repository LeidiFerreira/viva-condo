import { NextResponse } from "next/server";
import { getDocumentos, uploadDocumento } from "@/services/documento.service";

export async function GET() {
  try {
    const data = await getDocumentos();
    return NextResponse.json(data);
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const formData = await request.formData();
    const file = formData.get("file") as File;

    if (!file) {
      return NextResponse.json({ error: "Nenhum arquivo enviado" }, { status: 400 });
    }

    await uploadDocumento(file);
    return NextResponse.json({ message: "Upload realizado com sucesso" }, { status: 201 });
  } catch (error: any) {
    console.error("Erro upload:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}