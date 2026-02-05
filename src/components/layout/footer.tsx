export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-slate-950/80">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-8 text-sm text-white/60 md:flex-row md:items-center md:justify-between">
        <p>© {new Date().getFullYear()} APCC Ceará · Todos os direitos reservados.</p>
        <div className="flex gap-4">
          <a href="/politica" className="hover:text-white">
            Política de privacidade
          </a>
          <a href="/termos" className="hover:text-white">
            Termos de uso
          </a>
        </div>
      </div>
    </footer>
  );
}

