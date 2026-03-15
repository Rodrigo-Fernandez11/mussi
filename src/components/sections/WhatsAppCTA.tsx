import Container from "../layout/Container";
import ButtonLink from "../ui/ButtonLink";
import Section from "../ui/Section";

export default function WhatsAppCTA() {
  return (
    <Section id="contact">
      <Container className="flex flex-col items-center gap-6 rounded-3xl border border-zinc-200 bg-white py-12 text-center">
        <h2 className="text-3xl font-semibold text-zinc-900">
          Ready to order?
        </h2>
        <p className="max-w-xl text-base text-zinc-600">
          Send us a WhatsApp message with the product names and quantities.
          We will respond with pricing and delivery details.
        </p>
        <ButtonLink href="https://wa.me/0000000000" label="Chat on WhatsApp" />
        <p className="text-xs text-zinc-400">
          Replace the phone number with your business WhatsApp number.
        </p>
      </Container>
    </Section>
  );
}
