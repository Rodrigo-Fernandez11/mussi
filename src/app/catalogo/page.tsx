import type { Metadata } from "next";
import CatalogSection from "../../components/CatalogSection";
import PageHero from "../../components/PageHero";
import { products } from "../../data/products";
import { BRAND } from "../../data/brand";

export const metadata: Metadata = {
  title: "Catálogo",
  description:
    "Catálogo de ollas ALMA y productos Tupperware. Consultá por colores, tamaños y disponibilidad.",
  alternates: {
    canonical: "/catalogo",
  },
  openGraph: {
    url: "/catalogo",
    title: `Catálogo | ${BRAND.name}`,
    description:
      "Catálogo de ollas ALMA y productos Tupperware. Consultá por colores, tamaños y disponibilidad.",
  },
};

const itemListJsonLd = products.map((product, index) => ({
  "@type": "ListItem",
  position: index + 1,
  url: `${BRAND.url}/catalogo#${product.id}`,
  name: product.name,
}));

export default function CatalogPage() {
  const almaProducts = products.filter((product) => product.brand === "ALMA");
  const tupperProducts = products.filter(
    (product) => product.brand === "Tupperware"
  );

  return (
    <main>
      <PageHero
        eyebrow="Catálogo"
        title="Productos ALMA y Tupperware"
        subtitle="Selección completa de ollas, recipientes y utensilios. Consultanos por colores, tamaños y disponibilidad."
      />
      <CatalogSection
        id="alma"
        title="Línea ALMA"
        subtitle="Ollas y accesorios premium para cocinar todos los días."
        products={almaProducts}
      />
      <CatalogSection
        id="tupperware"
        title="Línea Tupperware"
        subtitle="Recipientes, utensilios y soluciones de guardado inteligentes."
        products={tupperProducts}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "ItemList",
            itemListElement: itemListJsonLd,
          }),
        }}
      />
    </main>
  );
}
