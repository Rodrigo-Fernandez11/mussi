import type { Metadata } from "next";
import InfoCard, { type InfoCardProps } from "../../components/InfoCard";
import PageHero from "../../components/PageHero";
import Container from "../../components/layout/Container";
import Section from "../../components/ui/Section";

export const metadata: Metadata = {
  title: "Nosotros",
  description:
    "Conocé el emprendimiento detrás del catálogo de ollas ALMA y productos Tupperware.",
  alternates: {
    canonical: "/nosotros",
  },
};

const items = [
  {
    title: "Nuestra misión",
    description:
      "Ofrecer utensilios y accesorios que mejoren la experiencia de cocinar, con atención personalizada y respuestas rápidas.",
  },
  {
    title: "Calidad real",
    description:
      "Probamos materiales y diseños antes de sumar un producto al catálogo para asegurarnos de que cumpla lo prometido.",
  },
  {
    title: "Cercanía",
    description:
      "Estamos disponibles por WhatsApp para ayudarte a elegir lo que mejor se adapte a tu cocina.",
  },
] satisfies InfoCardProps[];

export default function AboutPage() {
  return (
    <main>
      <PageHero
        eyebrow="Nosotros"
        title="Un emprendimiento cercano, pensado para tu cocina."
        subtitle="Seleccionamos productos funcionales, duraderos y lindos para el día a día. Queremos que cocinar sea más simple y ordenar tu cocina sea más fácil."
      />
      <Section className="bg-white">
        <Container className="grid gap-8 lg:grid-cols-3">
          {items.map((item) => (
            <InfoCard key={item.title} {...item} />
          ))}
        </Container>
      </Section>
    </main>
  );
}
