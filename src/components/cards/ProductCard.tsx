type ProductCardProps = {
  name: string;
  description: string;
  tags?: string[];
};

export default function ProductCard({
  name,
  description,
  tags = [],
}: ProductCardProps) {
  return (
    <article className="flex h-full flex-col gap-4 rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm">
      <div className="flex h-36 items-center justify-center rounded-xl bg-zinc-100 text-sm text-zinc-500">
        Product image
      </div>
      <div className="flex flex-col gap-2">
        <h3 className="text-lg font-semibold text-zinc-900">{name}</h3>
        <p className="text-sm text-zinc-600">{description}</p>
      </div>
      {tags.length > 0 ? (
        <div className="flex flex-wrap gap-2 text-xs text-zinc-500">
          {tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full border border-zinc-200 px-2 py-1"
            >
              {tag}
            </span>
          ))}
        </div>
      ) : null}
    </article>
  );
}
