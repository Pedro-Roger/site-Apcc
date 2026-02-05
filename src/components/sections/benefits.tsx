import { ASSOCIATION_BENEFITS } from "@/lib/constants";
import { Card } from "@/components/ui/card";

export function Benefits() {
  return (
    <section className="space-y-6">
      <div className="flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-sm uppercase tracking-[0.2em] text-emerald-300/80">
            Benefícios
          </p>
          <h2 className="text-3xl font-semibold text-white">
            Tudo o que o associado precisa em um único ambiente
          </h2>
        </div>
        <p className="text-sm text-white/70 md:w-1/2">
          A plataforma integra votação, sorteios, pagamento da anuidade, chatbot com IA
          e comunicação segmentada para reforçar a proximidade entre a APCC e os
          produtores.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {ASSOCIATION_BENEFITS.map((benefit) => (
          <Card key={benefit.title} className="bg-slate-900/60" title={benefit.title}>
            <p className="text-sm text-white/70">{benefit.description}</p>
          </Card>
        ))}
      </div>
    </section>
  );
}

