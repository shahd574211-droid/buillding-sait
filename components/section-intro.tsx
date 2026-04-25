import { cn } from "@/lib/utils";

export function SectionIntro({
  eyebrow,
  title,
  description,
  className,
}: {
  eyebrow: string;
  title: string;
  description: string;
  className?: string;
}) {
  return (
    <div className={cn("mx-auto max-w-3xl space-y-4 text-center", className)}>
      <p className="text-xs tracking-[0.12em] text-[var(--brand-gold)]">{eyebrow}</p>
      <h1 className="text-3xl font-medium tracking-[0.05em] text-white md:text-5xl">{title}</h1>
      <p className="text-sm leading-8 text-white/75 md:text-base">{description}</p>
    </div>
  );
}
