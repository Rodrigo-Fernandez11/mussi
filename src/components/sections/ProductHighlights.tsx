import Container from "../layout/Container";
import ProductCard from "../cards/ProductCard";
import Section from "../ui/Section";
import SectionHeading from "../ui/SectionHeading";

const products = [
  {
    name: "Premium Pot Set",
    description: "Even heat distribution and easy cleaning for daily cooking.",
    tags: ["Non-stick", "Induction ready"],
  },
  {
    name: "Modular Containers",
    description: "Stackable storage for grains, sauces, and leftovers.",
    tags: ["BPA-free", "Airtight"],
  },
  {
    name: "Everyday Utensils",
    description: "Comfortable grips and heat-resistant silicone heads.",
    tags: ["Heat safe", "Dishwasher friendly"],
  },
];

export default function ProductHighlights() {
  return (
    <Section id="products">
      <Container className="flex flex-col gap-10">
        <SectionHeading
          title="Featured kitchen essentials"
          subtitle="A few favorites from our catalog. Ask for the full list on WhatsApp."
        />
        <div className="grid gap-6 md:grid-cols-3">
          {products.map((product) => (
            <ProductCard key={product.name} {...product} />
          ))}
        </div>
      </Container>
    </Section>
  );
}
