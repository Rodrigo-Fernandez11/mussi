import type { Metadata } from "next";
import { CatalogSection } from "@/components";
import { Benefits, CTA, Hero, Testimonials } from "./components";
import { products } from "@/data/products";

export const metadata: Metadata = {
  title: "Inicio",
  description:
    "Catálogo de ollas ALMA y productos Tupperware. Pedidos rápidos por WhatsApp.",
};

export default function Home() {
  return (
    <main>
      <Hero />
      <CatalogSection products={products} />
      <Benefits />
      <Testimonials />
      <CTA />
    </main>
  );
}



