import { VOTING_GUARDS } from "@/lib/constants";
import { Card } from "@/components/ui/card";

export function VotingSecurity() {
  return (
    <section className="grid gap-6 md:grid-cols-2">
      <Card className="bg-gradient-to-br from-emerald-600/20 to-slate-900/60 p-8 text-white">
        <p className="text-sm uppercase tracking-[0.3em] text-emerald-200">
          Segurança e transparência
        </p>
        <h2 className="mt-4 text-3xl font-semibold">
          Votação eletrônica auditável com biometria facial e comprovante digital
        </h2>
        <p className="mt-3 text-sm text-white/70">
          Cada voto gera hash criptográfico, recibo com QR Code e logs completos para
          auditoria externa. O painel de apuração opera em tempo real com redundância.
        </p>
      </Card>
      <Card className="bg-black/40">
        <ul className="space-y-4 text-sm text-white/80">
          {VOTING_GUARDS.map((item) => (
            <li key={item} className="flex items-start gap-3">
              <span className="mt-1 h-2 w-2 rounded-full bg-emerald-400" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </Card>
    </section>
  );
}

