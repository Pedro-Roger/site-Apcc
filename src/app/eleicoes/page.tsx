import { Card } from "@/components/ui/card";
import { PUBLIC_BANNERS, VOTING_GUARDS } from "@/lib/constants";

const fases = [
  {
    title: "Pré-eleição",
    items: [
      "Homologação automática dos associados com 6+ meses",
      "Configuração das chapas (1, 2, 3) e mensagens oficiais",
      "Simulados de votação para auditores e diretores",
    ],
  },
  {
    title: "Dia da votação",
    items: [
      "Autenticação CPF + OTP + biometria facial",
      "Painel em tempo real com logs e alertas antifraude",
      "Envio de comprovante digital com QR Code",
    ],
  },
  {
    title: "Pós-eleição",
    items: [
      "Relatórios automáticos em PDF",
      "Exportação criptografada para auditorias externas",
      "Painel histórico para ABCC nacional",
    ],
  },
];

export default function EleicoesPage() {
  return (
    <div className="space-y-10">
      <div className="space-y-3">
        <p className="text-sm uppercase tracking-[0.2em] text-emerald-300/80">
          Painel de Eleições
        </p>
        <h1 className="text-4xl font-semibold text-white">
          Votação digital auditável com expansão garantida para a ABCC
        </h1>
        <p className="text-white/70">
          Do login ao comprovante, cada etapa gera evidências e logs. Diretores acompanham
          o quórum em tempo real e podem exportar relatórios de forma segura.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        {fases.map((fase) => (
          <Card key={fase.title} title={fase.title} className="bg-black/40">
            <ul className="space-y-2 text-sm text-white/70">
              {fase.items.map((item) => (
                <li key={item}>• {item}</li>
              ))}
            </ul>
          </Card>
        ))}
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        {PUBLIC_BANNERS.map((banner) => (
          <Card key={banner.cta} title={banner.cta} className="bg-gradient-to-br from-slate-900 to-emerald-900">
            <p className="text-sm text-white/80">{banner.description}</p>
          </Card>
        ))}
      </div>

      <Card className="bg-white/5 p-8">
        <h2 className="text-2xl font-semibold text-white">
          Controles de segurança aplicados
        </h2>
        <ul className="mt-4 space-y-3 text-sm text-white/80">
          {VOTING_GUARDS.map((guard) => (
            <li key={guard} className="flex gap-3">
              <span className="mt-1 h-2 w-2 rounded-full bg-emerald-400" />
              <span>{guard}</span>
            </li>
          ))}
        </ul>
      </Card>
    </div>
  );
}

