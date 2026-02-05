import { PaymentMethod, PaymentStatus } from "@prisma/client";

export type PaymentIntentPayload = {
  associateId: string;
  referenceYear: number;
  amountCents: number;
  method: PaymentMethod;
  description: string;
};

export type PaymentIntentResult = {
  checkoutUrl?: string;
  qrCodeBase64?: string;
  pixCopiaECola?: string;
  barcodeNumber?: string;
  providerReference: string;
  status: PaymentStatus;
};

export async function createPaymentIntent(
  payload: PaymentIntentPayload,
): Promise<PaymentIntentResult> {
  // TODO: integrar com gateway real (Pagar.me, Gerencianet ou Iugu).
  return {
    checkoutUrl: `https://pagamentos.apcc.org/checkout/${payload.associateId}`,
    qrCodeBase64: "data:image/png;base64,placeholder",
    pixCopiaECola: "pix|copiaecola|placeholder",
    barcodeNumber: "34191.79001 01043.510047 91020.150008 9 12340000010000",
    providerReference: `mock-${payload.associateId}-${Date.now()}`,
    status: PaymentStatus.PENDENTE,
  };
}

export async function handlePaymentWebhook(event: unknown) {
  // Implementar validações e atualização de status.
  console.info("Pagamento recebido", event);
}

