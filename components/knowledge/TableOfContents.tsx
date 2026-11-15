import type { KnowledgeArticle } from "@/lib/knowledge";

export function articleAnchor(heading: string) {
  return heading.toLocaleLowerCase("nl").replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}

export function TableOfContents({ article }: { article: KnowledgeArticle }) {
  return (
    <nav aria-label="Inhoud van dit artikel" className="border-t border-line-strong pt-5 lg:sticky lg:top-28">
      <h2 className="font-heading text-sm font-bold uppercase tracking-[0.12em] text-primary">In dit artikel</h2>
      <ol className="mt-4 space-y-1">
        {article.sections.map((section, index) => (
          <li key={section.heading}><a href={`#${articleAnchor(section.heading)}`} className="flex min-h-10 items-start gap-3 py-2 text-sm leading-6 text-muted hover:text-primary focus-visible:outline-2 focus-visible:outline-accent"><span className="text-accent-strong">{index + 1}.</span>{section.heading}</a></li>
        ))}
      </ol>
    </nav>
  );
}
