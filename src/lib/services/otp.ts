import crypto from "node:crypto";
import { addMinutes, isAfter } from "date-fns";
import { prisma } from "../prisma";

export async function createOtpChallenge(cpf: string, channel: "whatsapp" | "email") {
  const code = String(Math.floor(100000 + Math.random() * 900000));
  const codeHash = crypto.createHash("sha256").update(code).digest("hex");

  const challenge = await prisma.otpChallenge.create({
    data: {
      cpf,
      channel,
      codeHash,
      expiresAt: addMinutes(new Date(), 5),
    },
  });

  return { challenge, code };
}

export async function verifyOtpChallenge(id: string, code: string) {
  const challenge = await prisma.otpChallenge.findUnique({ where: { id } });
  if (!challenge) return false;

  if (challenge.consumedAt || isAfter(new Date(), challenge.expiresAt)) {
    return false;
  }

  const codeHash = crypto.createHash("sha256").update(code).digest("hex");
  if (challenge.codeHash !== codeHash) return false;

  await prisma.otpChallenge.update({
    where: { id },
    data: { consumedAt: new Date() },
  });

  return true;
}

