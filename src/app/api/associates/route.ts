import { NextResponse } from "next/server";
import { associateSchema } from "@/lib/zod";
import { upsertAssociate } from "@/lib/workflows/associate";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const payload = associateSchema.parse(body);
    const result = await upsertAssociate(payload);
    return NextResponse.json(result, { status: 201 });
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { message: "Erro ao salvar associado", error: (error as Error).message },
      { status: 400 },
    );
  }
}

