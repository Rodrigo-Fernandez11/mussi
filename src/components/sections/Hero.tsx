import Container from "../layout/Container";
import ButtonLink from "../ui/ButtonLink";
import Section from "../ui/Section";

export default function Hero() {
  return (
    <Section className="bg-zinc-50">
      <Container className="grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="flex flex-col gap-6">
          <span className="text-sm font-semibold uppercase tracking-[0.2em] text-zinc-500">
            Kitchen essentials
          </span>
          <h1 className="text-4xl font-semibold leading-tight tracking-tight text-zinc-900 sm:text-5xl">
            Durable pots, smart containers, and everyday utensils for modern
            kitchens.
          </h1>
          <p className="text-base text-zinc-600">
            Explore our curated catalog, ask questions, and order directly on
            WhatsApp. We help you pick the right tools for every recipe.
          </p>
          <div className="flex flex-wrap gap-3">
            <ButtonLink href="#products" label="Browse catalog" />
            <ButtonLink
              href="#contact"
              label="Order on WhatsApp"
              variant="outline"
            />
          </div>
        </div>
        <div className="flex h-72 items-center justify-center rounded-3xl border border-dashed border-zinc-300 bg-white text-zinc-400">
          Hero image placeholder
        </div>
      </Container>
    </Section>
  );
}
