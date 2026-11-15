import { cn } from "@/lib/utils";

export function SectionHeading({
  label,
  title,
  description,
  className,
  dark = false,
}: {
  label?: string;
  title: string;
  description?: string;
  className?: string;
  dark?: boolean;
}) {
  return (
    <div className={cn("max-w-3xl", className)}>
      {label ? (
        <div className={cn("mb-5 flex items-center gap-3 font-heading text-xs font-bold uppercase tracking-[0.16em]", dark ? "text-blue-100" : "text-primary")}>
          <span className="size-1.5 rounded-full bg-accent" aria-hidden="true" />
          <span>{label}</span>
          <span className={cn("h-px w-10", dark ? "bg-white/30" : "bg-line-strong")} aria-hidden="true" />
        </div>
      ) : null}
      <h2 className={cn("text-balance font-heading text-[clamp(1.85rem,4vw,3.25rem)] font-semibold leading-[1.08] tracking-[-0.045em]", dark ? "text-white" : "text-primary")}>
        {title}
      </h2>
      {description ? (
        <p className={cn("mt-5 max-w-2xl text-base leading-7 sm:text-lg sm:leading-8", dark ? "text-blue-100" : "text-muted")}>
          {description}
        </p>
      ) : null}
    </div>
  );
}
