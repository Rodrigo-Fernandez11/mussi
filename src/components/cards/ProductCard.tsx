import Image from "next/image";
import type { Product } from "@/data/products";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

type ProductCardProps = Product & {
  imageAlt?: string;
};

export default function ProductCard({
  id,
  name,
  description,
  price,
  image,
  imageAlt,
  brand,
}: ProductCardProps) {
  const message = `Hola quiero consultar por ${name}`;
  const whatsappUrl = buildWhatsAppUrl(message);
  const brandStyle =
    brand === "ALMA"
      ? "bg-zinc-900 text-white"
      : "bg-emerald-100 text-emerald-700";

  return (
    <article
      id={id}
      className="group flex h-full flex-col overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-sm transition duration-300 ease-out hover:-translate-y-1 hover:shadow-lg"
    >
      <div className="relative h-48 w-full">
        <Image
          src={image}
          alt={imageAlt ?? name}
          fill
          className="object-cover transition duration-300 ease-out group-hover:scale-[1.05]"
          sizes="(min-width: 1024px) 25vw, 100vw"
        />
        <span
          className={`absolute left-4 top-4 rounded-full px-3 py-1 text-xs font-semibold ${brandStyle}`}
        >
          {brand}
        </span>
      </div>
      <div className="flex flex-1 flex-col gap-4 p-5 sm:p-6">
        <div className="flex flex-col gap-2">
          <h3 className="text-lg font-semibold text-zinc-900 transition-colors group-hover:text-zinc-950">
            {name}
          </h3>
          <p className="text-sm text-zinc-600">{description}</p>
        </div>
        <div className="mt-auto flex items-center justify-between">
          <span className="text-base font-semibold text-zinc-900">{price}</span>
          <a
            href={whatsappUrl}
            className="inline-flex items-center justify-center rounded-full bg-emerald-600 px-4 py-2 text-xs font-semibold text-white transition duration-200 hover:-translate-y-0.5 hover:bg-emerald-500"
            target="_blank"
            rel="noopener noreferrer"
          >
            WhatsApp
          </a>
        </div>
      </div>
    </article>
  );
}


