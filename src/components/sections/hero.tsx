import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export function Hero() {
  return (
    <section className="relative isolate overflow-hidden rounded-[40px] border border-white/10 bg-gradient-to-br from-slate-900 via-slate-950 to-emerald-900 px-6 py-20 shadow-2xl">
      <div className="mx-auto max-w-3xl text-center text-white">
        <Badge>APCC · Ceará</Badge>
        <h1 className="mt-6 text-4xl font-semibold leading-tight md:text-5xl">
          Plataforma única para eleição, gestão de associados e comunicação direta
        </h1>
        <p className="mt-4 text-lg text-white/70">
          Votação digital com biometria, validação inteligente de produtores,
          pagamentos integrados e painel pronto para expansão nacional da ABCC.
        </p>
        <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Button asChild>
            <a href="/votacao">Entrar na votação</a>
          </Button>
          <Button asChild variant="ghost" className="text-white">
            <a href="/seja-associado">Quero ser associado</a>
          </Button>
        </div>
      </div>
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top,_rgba(16,185,129,0.35),_transparent_55%)]" />
    </section>
  );
}

