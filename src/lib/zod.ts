import { FarmingScale, PaymentMethod, DocumentType } from "@prisma/client";
import { z } from "zod";

export const documentSchema = z.object({
  url: z.string().url(),
  type: z.nativeEnum(DocumentType),
});

export const associateSchema = z.object({
  fullName: z.string().min(3),
  cpf: z.string().min(11).max(14),
  email: z.string().email(),
  whatsapp: z.string().min(10),
  city: z.string().min(2),
  state: z.string().length(2),
  gender: z.string().optional(),
  farmName: z.string().optional(),
  pondAreaHa: z.number().nonnegative().optional(),
  waterSheetHa: z.number().nonnegative().optional(),
  farmingScale: z.nativeEnum(FarmingScale),
  paymentMethod: z.nativeEnum(PaymentMethod),
  documents: z.array(documentSchema).min(3),
});

export const voteSchema = z.object({
  electionId: z.string().cuid(),
  slateId: z.string().cuid(),
  deviceFingerprint: z.string().min(16),
  facialVectorHash: z.string().min(32),
});

export type AssociateFormData = z.infer<typeof associateSchema>;

