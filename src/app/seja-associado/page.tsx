import { AssociateForm } from "@/components/forms/associate-form";
import { Card } from "@/components/ui/card";
import { FeatureGrid } from "@/components/sections/feature-grid";

export default function SejaAssociado() {
  return (
    <div className="space-y-10">
      <div className="space-y-3">
        <p className="text-sm uppercase tracking-[0.2em] text-emerald-300/80">
          Associação APCC
        </p>
        <h1 className="text-4xl font-semibold text-white">
          Comprove que é produtor e libere todos os benefícios
        </h1>
        <p className="text-white/70">
          O processo é 100% online: valide suas notas fiscais, pague a anuidade e acompanhe
          o status por WhatsApp ou pelo painel.
        </p>
      </div>

      <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
        <AssociateForm />
        <div className="space-y-6">
          <Card title="Checklist de validação" className="bg-black/40">
            <ul className="space-y-2 text-sm text-white/70">
              <li>✓ 3 notas fiscais recentes (últimos 90 dias)</li>
              <li>✓ Dados da fazenda e porte declarado</li>
              <li>✓ IA classifica automaticamente, equipe confirma</li>
              <li>✓ Status liberado após pagamento da anuidade</li>
            </ul>
          </Card>
          <FeatureGrid />
        </div>
      </div>
    </div>
  );
}

