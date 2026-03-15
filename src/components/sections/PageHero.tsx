type PageHeroProps = {
  eyebrow: string;
  title: string;
  subtitle?: string;
};

export default function PageHero({
  eyebrow,
  title,
  subtitle,
}: PageHeroProps) {
  return (
    <section className="bg-zinc-50">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-6 py-16 sm:py-20 animate-fade-in-up">
        <span className="text-xs font-semibold uppercase tracking-[0.25em] text-zinc-500">
          {eyebrow}
        </span>
        <h1 className="text-4xl font-semibold tracking-tight text-zinc-900 sm:text-5xl">
          {title}
        </h1>
        {subtitle ? (
          <p className="max-w-2xl text-base text-zinc-600 sm:text-lg">
            {subtitle}
          </p>
        ) : null}
      </div>
    </section>
  );
}


