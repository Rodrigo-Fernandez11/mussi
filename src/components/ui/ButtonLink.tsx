type ButtonLinkProps = {
  href: string;
  label: string;
  variant?: "primary" | "outline";
  className?: string;
};

export default function ButtonLink({
  href,
  label,
  variant = "primary",
  className,
}: ButtonLinkProps) {
  const base =
    "inline-flex items-center justify-center rounded-full px-5 py-2.5 text-sm font-semibold transition duration-200 ease-out";
  const styles =
    variant === "outline"
      ? "border border-zinc-300 text-zinc-900 hover:border-zinc-900 hover:-translate-y-0.5"
      : "bg-zinc-900 text-white hover:bg-zinc-800 hover:-translate-y-0.5";

  return (
    <a href={href} className={`${base} ${styles} ${className ?? ""}`.trim()}>
      {label}
    </a>
  );
}


