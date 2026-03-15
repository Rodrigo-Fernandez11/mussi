import Container from "./layout/Container";
import Section from "./ui/Section";
import SectionHeading from "./ui/SectionHeading";

type Testimonial = {
  quote: string;
  name: string;
  location: string;
};

const testimonials = [
  {
    quote:
      "Los recipientes mantienen todo fresco y el pedido llegó al día siguiente.",
    name: "Mariana R.",
    location: "CABA",
  },
  {
    quote: "Las ollas calientan parejo y son muy fáciles de limpiar.",
    name: "Lucas P.",
    location: "Rosario",
  },
  {
    quote: "Excelente atención y respuestas rápidas por WhatsApp.",
    name: "Carla M.",
    location: "Córdoba",
  },
] satisfies Testimonial[];

export default function Testimonials() {
  return (
    <Section className="bg-white section-grid">
      <Container className="flex flex-col gap-10 lg:gap-12">
        <SectionHeading
          title="Lo que dicen nuestros clientes"
          subtitle="Opiniones reales de quienes cocinan todos los días."
        />
        <div className="grid gap-6 lg:grid-cols-3">
          {testimonials.map((item) => (
            <figure
              key={item.name}
              className="flex flex-col gap-4 rounded-2xl border border-zinc-200 bg-zinc-50 p-6 shadow-sm transition duration-200 hover:-translate-y-0.5 hover:shadow-md"
            >
              <blockquote className="text-sm text-zinc-600">
                “{item.quote}”
              </blockquote>
              <figcaption className="text-sm font-semibold text-zinc-900">
                {item.name} · {item.location}
              </figcaption>
            </figure>
          ))}
        </div>
      </Container>
    </Section>
  );
}
