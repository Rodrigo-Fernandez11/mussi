import Container from "../layout/Container";
import Section from "../ui/Section";
import SectionHeading from "../ui/SectionHeading";

const steps = [
  {
    title: "Browse the catalog",
    description: "Review featured items or ask us for the latest list.",
  },
  {
    title: "Message on WhatsApp",
    description: "Share the product name, quantity, and your location.",
  },
  {
    title: "Confirm delivery",
    description: "We reply with pricing, payment options, and delivery times.",
  },
];

export default function HowToOrder() {
  return (
    <Section id="how-to-order" className="bg-zinc-50">
      <Container className="flex flex-col gap-10">
        <SectionHeading
          title="Order in three simple steps"
          subtitle="Fast replies, personalized recommendations, and flexible delivery."
        />
        <div className="grid gap-6 md:grid-cols-3">
          {steps.map((step, index) => (
            <div
              key={step.title}
              className="flex flex-col gap-3 rounded-2xl border border-zinc-200 bg-white p-6"
            >
              <span className="text-sm font-semibold text-zinc-500">
                Step {index + 1}
              </span>
              <h3 className="text-lg font-semibold text-zinc-900">
                {step.title}
              </h3>
              <p className="text-sm text-zinc-600">{step.description}</p>
            </div>
          ))}
        </div>
      </Container>
    </Section>
  );
}
