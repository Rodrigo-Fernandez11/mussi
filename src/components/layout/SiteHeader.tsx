import Container from "./Container";
import ButtonLink from "../ui/ButtonLink";

export default function SiteHeader() {
  return (
    <header className="border-b border-zinc-200 bg-white/80 backdrop-blur">
      <Container className="flex items-center justify-between py-4">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-zinc-900 text-white">
            KP
          </div>
          <div>
            <p className="text-sm font-semibold text-zinc-900">Kitchen Pro</p>
            <p className="text-xs text-zinc-500">Pots • Containers • Utensils</p>
          </div>
        </div>
        <nav className="hidden items-center gap-6 text-sm text-zinc-600 md:flex">
          <a href="#products" className="hover:text-zinc-900">
            Products
          </a>
          <a href="#how-to-order" className="hover:text-zinc-900">
            How to order
          </a>
          <a href="#contact" className="hover:text-zinc-900">
            Contact
          </a>
        </nav>
        <div className="hidden md:block">
          <ButtonLink href="#contact" label="Order on WhatsApp" />
        </div>
      </Container>
    </header>
  );
}
