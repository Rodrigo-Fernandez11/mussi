import Container from "./layout/Container";
import { BRAND } from "../data/brand";

export default function Footer() {
  return (
    <footer className="border-t border-zinc-200 bg-white">
      <Container className="flex flex-col gap-4 py-10 text-sm text-zinc-500 sm:flex-row sm:items-center sm:justify-between">
        <p>
          {BRAND.name} · {BRAND.tagline}.
        </p>
        <p>Lunes a sábado · 9:00 a 18:00</p>
      </Container>
    </footer>
  );
}
