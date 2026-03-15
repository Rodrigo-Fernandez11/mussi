export type InfoCardProps = {
  title: string;
  description: string;
  eyebrow?: string;
};

export default function InfoCard({
  title,
  description,
  eyebrow,
}: InfoCardProps) {
  return (
    <div className="flex flex-col gap-3 rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm">
      {eyebrow ? (
        <span className="text-xs font-semibold text-zinc-500">{eyebrow}</span>
      ) : null}
      <h3 className="text-lg font-semibold text-zinc-900">{title}</h3>
      <p className="text-sm text-zinc-600">{description}</p>
    </div>
  );
}


