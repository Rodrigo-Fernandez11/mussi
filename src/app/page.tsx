import type { Metadata } from "next";
import Benefits from "../components/Benefits";
import CTA from "../components/CTA";
import CatalogSection from "../components/CatalogSection";
import Hero from "../components/Hero";
import Testimonials from "../components/Testimonials";
import { products } from "../data/products";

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
