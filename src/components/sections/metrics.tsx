import { DASHBOARD_METRICS } from "@/lib/constants";
import { Card } from "@/components/ui/card";

export function Metrics() {
  return (
    <section className="grid gap-4 md:grid-cols-4">
      {DASHBOARD_METRICS.map((metric) => (
        <Card key={metric.label} className="bg-black/30">
          <p className="text-sm text-white/60">{metric.label}</p>
          <p className="mt-2 text-2xl font-semibold text-white">{metric.value}</p>
          <p className="text-xs text-emerald-300/90">{metric.trend}</p>
        </Card>
      ))}
    </section>
  );
}

