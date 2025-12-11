import { NextResponse } from "next/server";
import { getUsuarios, createUsuario } from "@/services/usuario.service";

export async function GET() {
  try {
    const data = await getUsuarios();
    return NextResponse.json(data);
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    await createUsuario(body);
    return NextResponse.json({ message: "Criado com sucesso" }, { status: 201 });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}