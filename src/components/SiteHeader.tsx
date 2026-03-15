import Link from "next/link";
import Container from "./layout/Container";
import { WHATSAPP_CATALOG_URL } from "../lib/whatsapp";
import { BRAND } from "../data/brand";

type NavLink = {
  href: string;
  label: string;
};

const navLinks = [
  { href: "/", label: "Inicio" },
  { href: "/catalogo", label: "Catálogo" },
  { href: "/como-comprar", label: "Cómo comprar" },
  { href: "/nosotros", label: "Nosotros" },
  { href: "/faq", label: "Preguntas" },
] satisfies NavLink[];

export default function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-zinc-200 bg-white/90 backdrop-blur">
      <Container className="flex items-center justify-between py-4">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-zinc-900 text-sm font-semibold text-white">
            CH
          </div>
          <div>
            <p className="text-sm font-semibold text-zinc-900">
              {BRAND.name}
            </p>
            <p className="text-xs text-zinc-500">{BRAND.tagline}</p>
          </div>
        </div>
        <nav className="hidden items-center gap-6 text-sm text-zinc-600 lg:flex">
          {navLinks.map((link) => (
            <Link key={link.href} href={link.href} className="hover:text-zinc-900">
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="hidden items-center gap-3 lg:flex">
          <a
            href={WHATSAPP_CATALOG_URL}
            className="inline-flex items-center justify-center rounded-full bg-zinc-900 px-4 py-2 text-xs font-semibold text-white transition duration-200 hover:bg-zinc-800"
          >
            WhatsApp
          </a>
        </div>
        <details className="relative lg:hidden">
          <summary className="cursor-pointer list-none rounded-full border border-zinc-200 px-3 py-2 text-xs font-semibold text-zinc-700 transition hover:border-zinc-300">
            Menú
          </summary>
          <div className="absolute right-0 mt-3 w-56 rounded-2xl border border-zinc-200 bg-white p-4 shadow-lg">
            <nav className="flex flex-col gap-3 text-sm text-zinc-700">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="rounded-lg px-2 py-1.5 transition hover:bg-zinc-50 hover:text-zinc-900"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
            <a
              href={WHATSAPP_CATALOG_URL}
              className="mt-4 inline-flex w-full items-center justify-center rounded-full bg-zinc-900 px-4 py-2 text-xs font-semibold text-white transition duration-200 hover:bg-zinc-800"
            >
              WhatsApp
            </a>
          </div>
        </details>
      </Container>
    </header>
  );
}
