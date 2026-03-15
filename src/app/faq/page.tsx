import type { Metadata } from "next";
import InfoCard, { type InfoCardProps } from "../../components/InfoCard";
import PageHero from "../../components/PageHero";
import Container from "../../components/layout/Container";
import Section from "../../components/ui/Section";

export const metadata: Metadata = {
  title: "Preguntas frecuentes",
  description:
    "Respuestas sobre compras, envíos y pagos para ollas ALMA y productos Tupperware.",
  alternates: {
    canonical: "/faq",
  },
};

const faqs = [
  {
    title: "¿Cómo consulto stock?",
    description:
      "Escribinos por WhatsApp con el nombre del producto y te confirmamos disponibilidad.",
  },
  {
    title: "¿Hacen envíos?",
    description:
      "Sí, coordinamos envíos a domicilio y puntos de encuentro según la zona.",
  },
  {
    title: "¿Qué medios de pago aceptan?",
    description:
      "Transferencia bancaria, efectivo y billeteras virtuales (a coordinar).",
  },
  {
    title: "¿Puedo pedir por mayor?",
    description: "Sí, tenemos precios especiales para compras por cantidad.",
  },
] satisfies InfoCardProps[];

export default function FaqPage() {
  return (
    <main>
      <PageHero
        eyebrow="Preguntas frecuentes"
        title="Respondemos tus dudas más comunes."
      />
      <Section className="bg-white">
        <Container className="flex flex-col gap-6">
          {faqs.map((item) => (
            <InfoCard key={item.title} {...item} />
          ))}
        </Container>
      </Section>
    </main>
  );
}
