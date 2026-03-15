import { Container } from "../layout";
import { Section, SectionHeading } from "../ui";
import { ProductCard } from "../cards";
import type { Product } from "@/data/products";

type CatalogSectionProps = {
  id?: string;
  title?: string;
  subtitle?: string;
  products: Product[];
};

export default function CatalogSection({
  id = "catalogo",
  title = "Catálogo destacado",
  subtitle = "Explorá nuestros esenciales de cocina más pedidos.",
  products,
}: CatalogSectionProps) {
  return (
    <Section id={id} className="bg-white">
      <Container className="flex flex-col gap-10 lg:gap-12">
        <SectionHeading title={title} subtitle={subtitle} />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((product) => (
            <ProductCard key={product.id} {...product} />
          ))}
        </div>
      </Container>
    </Section>
  );
}


