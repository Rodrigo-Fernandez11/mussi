import Container from "./Container";

export default function SiteFooter() {
  return (
    <footer className="border-t border-zinc-200 bg-white">
      <Container className="flex flex-col gap-4 py-10 text-sm text-zinc-500 sm:flex-row sm:items-center sm:justify-between">
        <p>Kitchen Pro Catalog. All rights reserved.</p>
        <p>Open hours: Mon-Sat, 9:00 to 18:00.</p>
      </Container>
    </footer>
  );
}
