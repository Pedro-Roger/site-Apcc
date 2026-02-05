import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Sistema APCC · Votação, Gestão e Associação",
  description:
    "Plataforma Next.js para eleição online segura, cadastro de associados e comunicação integrada da APCC Ceará.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <Navbar />
        <main className="bg-slate-950 text-white">
          <div className="mx-auto max-w-6xl space-y-20 px-4 py-12">{children}</div>
        </main>
        <Footer />
      </body>
    </html>
  );
}
