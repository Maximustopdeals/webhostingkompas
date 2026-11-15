import Link from "next/link";
import { ChevronRight } from "lucide-react";

export function Breadcrumbs({ items }: { items: { name: string; href?: string }[] }) {
  return (
    <nav aria-label="Kruimelpad" className="mb-8">
      <ol className="flex flex-wrap items-center gap-2 text-sm text-muted">
        <li><Link className="py-2 hover:text-primary focus-visible:outline-2 focus-visible:outline-accent" href="/">Home</Link></li>
        {items.map((item) => (
          <li key={item.name} className="flex items-center gap-2">
            <ChevronRight className="size-3.5" aria-hidden="true" />
            {item.href ? <Link className="py-2 hover:text-primary focus-visible:outline-2 focus-visible:outline-accent" href={item.href}>{item.name}</Link> : <span aria-current="page" className="text-ink">{item.name}</span>}
          </li>
        ))}
      </ol>
    </nav>
  );
}
