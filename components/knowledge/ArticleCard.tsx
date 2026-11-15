import Link from "next/link";
import { ArrowRight, Clock3 } from "lucide-react";
import type { KnowledgeArticle } from "@/lib/knowledge";

export function ArticleCard({ article }: { article: KnowledgeArticle }) {
  return (
    <article className="group relative border-t border-line-strong py-6">
      <div className="flex items-center justify-between gap-4 text-xs font-semibold uppercase tracking-[0.12em] text-muted">
        <span>{article.category}</span>
        <span className="inline-flex items-center gap-1.5 normal-case tracking-normal"><Clock3 className="size-3.5" aria-hidden="true" />{article.readingTime}</span>
      </div>
      <h3 className="mt-4 font-heading text-2xl font-semibold leading-tight tracking-[-0.035em] text-primary">
        <Link href={`/kennisbank/${article.slug}/`} className="after:absolute after:inset-0 focus-visible:outline-2 focus-visible:outline-accent">{article.title}</Link>
      </h3>
      <p className="mt-3 leading-7 text-muted">{article.description}</p>
      <Link href={`/kennisbank/${article.slug}/`} className="relative mt-5 inline-flex min-h-11 items-center gap-2 font-heading text-sm font-bold text-primary group-hover:text-accent-strong focus-visible:outline-2 focus-visible:outline-accent">Lees het artikel<ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" /></Link>
    </article>
  );
}
