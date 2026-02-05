import { implementationTimeline } from "@/data/timeline";
import { Card } from "@/components/ui/card";

export function Timeline() {
  return (
    <section className="space-y-6">
      <div>
        <p className="text-sm uppercase tracking-[0.2em] text-emerald-300/80">
          Roadmap
        </p>
        <h2 className="mt-2 text-3xl font-semibold text-white">
          Implementação em ondas curtas, com entregas quinzenais
        </h2>
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        {implementationTimeline.map((phase) => (
          <Card key={phase.phase} title={`${phase.phase} · ${phase.title}`}>
            <ul className="mt-3 space-y-2 text-sm text-white/70">
              {phase.items.map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <span className="h-2 w-2 rounded-full bg-emerald-400" />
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

