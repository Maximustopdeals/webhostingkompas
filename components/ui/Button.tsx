import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

type ButtonLinkProps = {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "light" | "text";
  className?: string;
  sponsored?: boolean;
};

const styles = {
  primary:
    "bg-accent-strong text-white hover:bg-primary shadow-none border border-accent-strong hover:border-primary",
  secondary:
    "bg-transparent text-ink border border-line-strong hover:border-primary hover:bg-blue-soft",
  light:
    "bg-white text-primary border border-white hover:bg-blue-soft hover:border-blue-soft",
  text: "text-primary border border-transparent hover:text-accent-strong px-0",
};

export function ButtonLink({
  href,
  children,
  variant = "primary",
  className,
  sponsored = false,
}: ButtonLinkProps) {
  const external = href.startsWith("http");
  const classes = cn(
    "group inline-flex min-h-12 items-center justify-center gap-2.5 rounded-full px-6 py-3 font-heading text-sm font-bold tracking-[-0.01em] transition-colors duration-200 ease-out focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent",
    styles[variant],
    className,
  );
  const content = (
    <>
      <span>{children}</span>
      {external ? (
        <ArrowUpRight aria-hidden="true" className="size-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      ) : variant !== "text" ? (
        <ArrowRight aria-hidden="true" className="size-4 transition-transform duration-200 group-hover:translate-x-1" />
      ) : null}
    </>
  );

  if (external) {
    return (
      <a
        href={href}
        className={classes}
        target="_blank"
        rel={sponsored ? "sponsored noopener noreferrer" : "noopener noreferrer"}
      >
        {content}
      </a>
    );
  }

  return (
    <Link href={href} className={classes}>
      {content}
    </Link>
  );
}
