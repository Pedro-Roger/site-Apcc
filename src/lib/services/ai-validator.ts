type InvoiceAnalysis = {
  isShrimpProducer: boolean;
  confidence: number;
  observations: string[];
};

export async function analyzeInvoice(
  buffer: ArrayBuffer,
  filename: string,
): Promise<InvoiceAnalysis> {
  console.info("Analisando nota fiscal via IA", { filename, size: buffer.byteLength });

  // Integrar com OCR + LLM (Textract + Bedrock, Vertex AI, Azure AI etc.)
  return {
    isShrimpProducer: true,
    confidence: 0.94,
    observations: ["Produto identificado como camarão", "CFOP compatível"],
  };
}

