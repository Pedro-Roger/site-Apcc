import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { VOTING_GUARDS } from "@/lib/constants";

const steps = [
  {
    title: "Login com CPF",
    description:
      "Associado informa CPF e recebe OTP via WhatsApp ou e-mail. IP e dispositivo são registrados.",
  },
  {
    title: "Biometria facial",
    description:
      "SDK embarcado faz match com a foto validada na entrada do associado e gera evidência criptografada.",
  },
  {
    title: "Seleção da chapa",
    description:
      "Chapas 1, 2 ou 3 com bios completas, plano e vídeo. O voto é cifrado e assinado.",
  },
  {
    title: "Comprovante",
    description:
      "Recibo com QR Code enviado por e-mail/WhatsApp. Painel mostra quórum e logs em tempo real.",
  },
];

export default function VotacaoPage() {
  return (
    <div className="space-y-10">
      <div className="space-y-3">
        <p className="text-sm uppercase tracking-[0.2em] text-emerald-300/80">Votação</p>
        <h1 className="text-4xl font-semibold text-white">
          Inicie o processo de votação digital da APCC
        </h1>
        <p className="text-white/70">
          Certifique-se de estar com um documento em mãos e em ambiente iluminado para a
          biometria facial.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-4">
        {steps.map((step, index) => (
          <Card key={step.title} className="bg-black/40">
            <div className="text-sm uppercase tracking-widest text-white/50">
              Passo {index + 1}
            </div>
            <h3 className="mt-2 text-lg font-semibold text-white">{step.title}</h3>
            <p className="mt-2 text-sm text-white/70">{step.description}</p>
          </Card>
        ))}
      </div>

      <Card className="bg-gradient-to-r from-emerald-600/30 to-slate-900/60 p-8">
        <h2 className="text-2xl font-semibold text-white">Verificações automáticas</h2>
        <ul className="mt-4 grid gap-4 md:grid-cols-2">
          {VOTING_GUARDS.map((guard) => (
            <li key={guard} className="flex gap-3 text-sm text-white/80">
              <span className="mt-1 h-2 w-2 rounded-full bg-emerald-400" />
              <span>{guard}</span>
            </li>
          ))}
        </ul>
        <Button className="mt-8 w-full md:w-auto">Iniciar votação</Button>
      </Card>
    </div>
  );
}

