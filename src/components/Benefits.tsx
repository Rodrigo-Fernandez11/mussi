import Container from "./layout/Container";
import Section from "./ui/Section";
import SectionHeading from "./ui/SectionHeading";
import InfoCard, { type InfoCardProps } from "./InfoCard";

const benefits = [
  {
    title: "ALMA y Tupperware",
    description:
      "Trabajamos con líneas reconocidas por su durabilidad y diseño funcional.",
  },
  {
    title: "Guardado inteligente",
    description:
      "Recipientes herméticos y apilables para mantener todo fresco.",
  },
  {
    title: "Atención rápida",
    description: "Recomendaciones personalizadas por WhatsApp.",
  },
] satisfies InfoCardProps[];

export default function Benefits() {
  return (
    <Section className="bg-zinc-50 section-grid">
      <Container className="flex flex-col gap-10 lg:gap-12">
        <SectionHeading
          title="Por qué nos eligen"
          subtitle="Diseño pensado, calidad confiable y pedidos rápidos en un solo lugar."
        />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {benefits.map((benefit) => (
            <InfoCard key={benefit.title} {...benefit} />
          ))}
        </div>
      </Container>
    </Section>
  );
}
