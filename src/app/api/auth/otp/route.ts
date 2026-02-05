import { NextResponse } from "next/server";
import { createOtpChallenge, verifyOtpChallenge } from "@/lib/services/otp";

export async function POST(request: Request) {
  const { cpf, channel } = await request.json();
  if (!cpf) {
    return NextResponse.json({ message: "CPF obrigatório" }, { status: 400 });
  }

  const { challenge, code } = await createOtpChallenge(
    cpf,
    channel === "email" ? "email" : "whatsapp",
  );

  // TODO: enviar código via WhatsApp/e-mail.
  console.info("OTP gerado", code);

  return NextResponse.json({ challengeId: challenge.id }, { status: 201 });
}

export async function PUT(request: Request) {
  const { challengeId, code } = await request.json();
  const valid = await verifyOtpChallenge(challengeId, code);
  if (!valid) {
    return NextResponse.json({ message: "Código inválido" }, { status: 400 });
  }

  return NextResponse.json({ message: "OTP validado" }, { status: 200 });
}

