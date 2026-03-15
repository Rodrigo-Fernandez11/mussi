import Image from "next/image";
import Container from "./layout/Container";
import Section from "./ui/Section";
import ButtonLink from "./ui/ButtonLink";

const heroHighlights = [
  "Líneas ALMA y Tupperware",
  "Recipientes herméticos y ollas premium",
  "Asesoramiento por WhatsApp",
];

export default function Hero() {
  return (
    <Section className="relative overflow-hidden bg-zinc-50">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-24 right-6 h-64 w-64 rounded-full bg-emerald-200/50 blur-3xl" />
        <div className="absolute bottom-0 left-0 h-72 w-72 rounded-full bg-zinc-200/70 blur-3xl" />
      </div>
      <Container className="relative flex flex-col gap-10 lg:flex-row lg:items-center lg:gap-16">
        <div className="flex flex-1 flex-col gap-6">
          <span className="text-xs font-semibold uppercase tracking-[0.25em] text-zinc-500">
            Emprendimiento de cocina
          </span>
          <h1 className="text-4xl font-semibold leading-tight tracking-tight text-zinc-900 sm:text-5xl lg:text-6xl">
            Ollas ALMA y productos Tupperware para cocinar, guardar y servir mejor.
          </h1>
          <p className="text-base text-zinc-600 sm:text-lg">
            Selección curada de esenciales para tu cocina. Consultá por colores,
            tamaños y disponibilidad, con atención rápida por WhatsApp.
          </p>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <ButtonLink href="/catalogo" label="Ver catálogo" />
            <ButtonLink
              href="/#contacto"
              label="Pedir por WhatsApp"
              variant="outline"
            />
          </div>
          <ul className="grid gap-3 text-sm text-zinc-600 sm:grid-cols-2">
            {heroHighlights.map((item) => (
              <li key={item} className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-zinc-900" />
                {item}
              </li>
            ))}
          </ul>
        </div>
        <div className="relative flex-1">
          <div className="overflow-hidden rounded-3xl border border-zinc-200 bg-white shadow-sm animate-float-slow">
            <div className="relative h-64 w-full sm:h-80">
              <Image
                src="/hero-kitchen.svg"
                alt="Catálogo de cocina"
                fill
                className="object-cover"
                sizes="(min-width: 1024px) 50vw, 100vw"
                priority
              />
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}
