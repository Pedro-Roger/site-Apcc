import { DASHBOARD_METRICS, PUBLIC_BANNERS } from "@/lib/constants";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const filtros = ["Estado", "Status", "Porte", "Elegibilidade"];

export default function DashboardPage() {
  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="text-sm uppercase tracking-[0.2em] text-emerald-300/80">
            Painel da Diretoria
          </p>
          <h1 className="text-4xl font-semibold text-white">
            Visão unificada dos associados, pagamentos e eleições
          </h1>
        </div>
        <Button>Exportar relatório PDF</Button>
      </div>

      <div className="grid gap-4 md:grid-cols-4">
        {DASHBOARD_METRICS.map((metric) => (
          <Card key={metric.label} className="bg-black/40">
            <p className="text-sm text-white/60">{metric.label}</p>
            <p className="mt-2 text-3xl font-semibold text-white">{metric.value}</p>
            <p className="text-xs text-emerald-300">{metric.trend}</p>
          </Card>
        ))}
      </div>

      <Card className="bg-white/5 p-6">
        <div className="flex flex-wrap gap-3">
          {filtros.map((filter) => (
            <button
              key={filter}
              className="rounded-full border border-white/10 px-4 py-2 text-sm text-white hover:border-emerald-400"
            >
              {filter}
            </button>
          ))}
        </div>
        <div className="mt-6 grid gap-4 text-sm text-white/80 md:grid-cols-2">
          <ul className="space-y-2 rounded-2xl bg-black/30 p-4">
            <li className="text-xs uppercase tracking-[0.3em] text-white/40">
              Associados recentes
            </li>
            <li>• Maria Souza · Fortaleza/CE · status: Pendente pagamento</li>
            <li>• Roberto Lima · Aracati/CE · status: Ativo</li>
            <li>• Chico Barros · Mossoró/RN · status: Em validação</li>
          </ul>
          <ul className="space-y-2 rounded-2xl bg-black/30 p-4">
            <li className="text-xs uppercase tracking-[0.3em] text-white/40">
              Alertas
            </li>
            <li>• 12 pagamentos com boleto vencendo hoje</li>
            <li>• 3 votos aguardando revisão facial manual</li>
            <li>• 1 webhook de WhatsApp com erro</li>
          </ul>
        </div>
      </Card>

      <div className="grid gap-4 md:grid-cols-3">
        {PUBLIC_BANNERS.map((banner) => (
          <Card key={banner.cta} className="bg-black/30" title={banner.cta}>
            <p className="text-sm text-white/70">{banner.description}</p>
          </Card>
        ))}
      </div>
    </div>
  );
}

