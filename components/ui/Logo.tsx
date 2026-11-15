import Link from "next/link";
import { cn } from "@/lib/utils";

export function CompassMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" className={cn("size-9", className)} aria-hidden="true">
      <circle cx="20" cy="20" r="17.5" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <path d="M20 2.5v4M20 33.5v4M2.5 20h4M33.5 20h4" stroke="currentColor" strokeWidth="1.5" />
      <path d="M25.8 12.1 22.3 22.3 12.1 25.8l3.5-10.2 10.2-3.5Z" fill="currentColor" />
      <path d="m25.8 12.1-3.5 10.2-10.2 3.5 13.7-13.7Z" fill="#20A779" />
      <circle cx="19.45" cy="19.45" r="1.8" fill="white" />
    </svg>
  );
}

export function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link
      href="/"
      aria-label="WebhostingKompas, naar de homepage"
      className={cn(
        "inline-flex min-h-11 shrink-0 items-center gap-2.5 whitespace-nowrap font-heading text-[1.05rem] font-bold tracking-[-0.035em] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent",
        light ? "text-white" : "text-primary",
      )}
    >
      <CompassMark className="shrink-0" />
      <span>WebhostingKompas<span className="text-accent">.</span></span>
    </Link>
  );
}
