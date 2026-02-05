import { FEATURE_SECTIONS } from "@/lib/constants";
import { Card } from "@/components/ui/card";

export function FeatureGrid() {
  return (
    <section className="space-y-6">
      <div>
        <p className="text-sm uppercase tracking-[0.2em] text-emerald-300/80">
          Fluxos críticos
        </p>
        <h2 className="mt-2 text-3xl font-semibold text-white">
          Votação segura, cadastro validado e comunicação em tempo real
        </h2>
      </div>
      <div className="grid gap-6 md:grid-cols-2">
        {FEATURE_SECTIONS.map((section) => (
          <Card key={section.title} title={section.title}>
            <ul className="space-y-3 text-sm text-white/70">
              {section.highlights.map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <span className="mt-1 h-2 w-2 rounded-full bg-emerald-400" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </Card>
        ))}
      </div>
    </section>
  );
}

