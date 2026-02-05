import crypto from "node:crypto";
import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { voteSchema } from "@/lib/zod";

export async function POST(request: Request) {
  try {
    const { electionId, slateId, deviceFingerprint, facialVectorHash } = voteSchema.parse(
      await request.json(),
    );

    const associateIdHeader = request.headers.get("x-associate-id");
    const associateId = associateIdHeader ?? deviceFingerprint;

    const associate = await prisma.associate.findUnique({
      where: { id: associateId },
    });

    if (!associate) {
      return NextResponse.json(
        { message: "Associado não encontrado" },
        { status: 404 },
      );
    }

    const now = new Date();
    const hashSignature = crypto
      .createHash("sha256")
      .update(`${associate.id}-${electionId}-${now.toISOString()}`)
      .digest("hex");

    const vote = await prisma.vote.create({
      data: {
        associateId: associate.id,
        electionId,
        slateId,
        ipAddress: "0.0.0.0",
        deviceFingerprint,
        facialVectorHash,
        receiptQrPayload: hashSignature,
        cipherPayload: hashSignature,
        hashSignature,
      },
    });

    return NextResponse.json(
      {
        voteId: vote.id,
        receiptQrPayload: vote.receiptQrPayload,
        hashSignature: vote.hashSignature,
      },
      { status: 201 },
    );
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { message: "Erro ao registrar voto", error: (error as Error).message },
      { status: 400 },
    );
  }
}

