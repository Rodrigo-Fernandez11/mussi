import type { Metadata } from "next";
import InfoCard, { type InfoCardProps } from "../../components/InfoCard";
import PageHero from "../../components/PageHero";
import Container from "../../components/layout/Container";
import Section from "../../components/ui/Section";

export const metadata: Metadata = {
  title: "Cómo comprar",
  description:
    "Guía rápida para comprar ollas ALMA y productos Tupperware por WhatsApp.",
  alternates: {
    canonical: "/como-comprar",
  },
};

const steps = [
  {
    title: "Elegí tus productos",
    description:
      "Revisá el catálogo y anotá los nombres, tamaños y cantidades.",
  },
  {
    title: "Escribinos por WhatsApp",
    description:
      "Enviá tu pedido con dirección y barrio para calcular el envío.",
  },
  {
    title: "Confirmamos y enviamos",
    description:
      "Te respondemos con el total, medios de pago y tiempo de entrega.",
  },
] satisfies InfoCardProps[];

export default function ComoComprarPage() {
  return (
    <main>
      <PageHero
        eyebrow="Cómo comprar"
        title="Comprar es simple y rápido."
        subtitle="Respondemos por WhatsApp y te ayudamos a elegir lo mejor para tu cocina."
      />
      <Section className="bg-white">
        <Container className="grid gap-6 md:grid-cols-3">
          {steps.map((step, index) => (
            <InfoCard
              key={step.title}
              eyebrow={`Paso ${index + 1}`}
              title={step.title}
              description={step.description}
            />
          ))}
        </Container>
      </Section>
    </main>
  );
}
