"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { Button } from "../ui/button";

const links = [
  { href: "/", label: "Início" },
  { href: "/eleicoes", label: "Eleições" },
  { href: "/seja-associado", label: "Seja associado" },
  { href: "/dashboard", label: "Painel" },
];

export function Navbar() {
  const pathname = usePathname();
  return (
    <header className="sticky top-0 z-30 border-b border-white/10 bg-slate-950/80 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-4">
        <Link href="/" className="font-semibold tracking-tight text-white">
          <img src="/logo B.png" alt="APCC Ceará" className="w-20 h-20" />
        </Link>

        <nav className="hidden items-center gap-5 text-sm text-white/70 md:flex">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "transition hover:text-white",
                pathname === link.href ? "text-white" : undefined,
              )}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <Button asChild variant="primary" className="hidden md:inline-flex">
          <Link href="/votacao">Acessar votação</Link>
        </Button>
      </div>
    </header>
  );
}

