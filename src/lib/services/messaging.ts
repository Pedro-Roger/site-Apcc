type WhatsAppMessage = {
  to: string;
  template: string;
  variables?: Record<string, string>;
};

export async function sendWhatsAppMessage(message: WhatsAppMessage) {
  if (!process.env.WHATSAPP_API_TOKEN) {
    console.warn("Token do WhatsApp não configurado.");
    return;
  }

  // Placeholder para integração com Meta Cloud API.
  console.info("WhatsApp enviado", message);
}

export async function broadcastTemplate(
  numbers: string[],
  template: string,
  variables?: Record<string, string>,
) {
  return Promise.all(
    numbers.map((to) => sendWhatsAppMessage({ to, template, variables })),
  );
}

