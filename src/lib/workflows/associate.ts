import { Prisma } from "@prisma/client";
import { revalidatePath } from "next/cache";
import { prisma } from "../prisma";
import { createPaymentIntent } from "../services/payment-gateway";
import type { z } from "zod";
import { associateSchema } from "../zod";

export async function upsertAssociate(data: z.infer<typeof associateSchema>) {
  const associate = await prisma.associate.upsert({
    where: { cpf: data.cpf },
    create: {
      fullName: data.fullName,
      cpf: data.cpf,
      email: data.email,
      whatsapp: data.whatsapp,
      city: data.city,
      state: data.state,
      gender: data.gender,
      farmName: data.farmName,
      pondAreaHa: data.pondAreaHa ? new Prisma.Decimal(data.pondAreaHa) : undefined,
      waterSheetHa: data.waterSheetHa
        ? new Prisma.Decimal(data.waterSheetHa)
        : undefined,
      farmingScale: data.farmingScale,
      documents: {
        createMany: {
          data: data.documents.map((doc) => ({
            type: doc.type,
            url: doc.url,
          })),
        },
      },
    },
    update: {
      fullName: data.fullName,
      email: data.email,
      whatsapp: data.whatsapp,
      city: data.city,
      state: data.state,
      gender: data.gender,
      farmName: data.farmName,
      pondAreaHa: data.pondAreaHa ? new Prisma.Decimal(data.pondAreaHa) : undefined,
      waterSheetHa: data.waterSheetHa
        ? new Prisma.Decimal(data.waterSheetHa)
        : undefined,
      farmingScale: data.farmingScale,
    },
  });

  const paymentIntent = await createPaymentIntent({
    associateId: associate.id,
    referenceYear: new Date().getFullYear(),
    amountCents: 75000,
    method: data.paymentMethod,
    description: "Anuidade APCC",
  });

  await prisma.payment.create({
    data: {
      associateId: associate.id,
      referenceYear: new Date().getFullYear(),
      method: data.paymentMethod,
      status: paymentIntent.status,
      amountCents: 75000,
      dueDate: new Date(),
      provider: "gateway-mock",
      providerReference: paymentIntent.providerReference,
    },
  });

  revalidatePath("/dashboard");

  return {
    associate,
    paymentIntent,
  };
}

