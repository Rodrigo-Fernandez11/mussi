import Container from "./layout/Container";
import Section from "./ui/Section";
import ButtonLink from "./ui/ButtonLink";
import { WHATSAPP_TEMPLATE_URL } from "../lib/whatsapp";

export default function CTA() {
  return (
    <Section id="contacto" className="relative overflow-hidden bg-zinc-900">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute right-10 top-10 h-40 w-40 rounded-full bg-emerald-400/20 blur-3xl" />
      </div>
      <Container className="relative flex flex-col items-center gap-6 text-center text-white">
        <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl lg:text-5xl">
          ¿Listo para hacer tu pedido?
        </h2>
        <p className="max-w-2xl text-base text-zinc-200">
          Enviá el nombre del producto y la cantidad. Te confirmamos precio y
          entrega al instante.
        </p>
        <ButtonLink
          href={WHATSAPP_TEMPLATE_URL}
          label="Chatear por WhatsApp"
          className="bg-white text-zinc-900 hover:bg-zinc-100"
        />
      </Container>
    </Section>
  );
}
