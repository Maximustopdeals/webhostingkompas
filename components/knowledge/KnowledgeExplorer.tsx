"use client";

import { useMemo, useState } from "react";
import { Search, X } from "lucide-react";
import { ArticleCard } from "./ArticleCard";
import { knowledgeArticles, knowledgeCategories } from "@/lib/knowledge";
import { cn } from "@/lib/utils";

export function KnowledgeExplorer() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<(typeof knowledgeCategories)[number]>("Alles");

  const filtered = useMemo(() => {
    const normalized = query.trim().toLocaleLowerCase("nl");
    return knowledgeArticles.filter((article) => {
      const inCategory = category === "Alles" || article.category === category;
      const matches = !normalized || `${article.title} ${article.description}`.toLocaleLowerCase("nl").includes(normalized);
      return inCategory && matches;
    });
  }, [query, category]);

  return (
    <div>
      <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end">
        <div>
          <label htmlFor="kennisbank-zoeken" className="font-heading text-sm font-bold text-primary">Zoek in de kennisbank</label>
          <div className="relative mt-2 max-w-xl">
            <Search className="pointer-events-none absolute left-4 top-1/2 size-5 -translate-y-1/2 text-muted" aria-hidden="true" />
            <input id="kennisbank-zoeken" type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Bijvoorbeeld back-up of overstappen" className="min-h-13 w-full border border-line-strong bg-white py-3 pl-12 pr-12 text-base text-ink outline-none placeholder:text-muted focus:border-accent focus:ring-2 focus:ring-accent/20" />
            {query ? <button type="button" onClick={() => setQuery("")} aria-label="Zoekopdracht wissen" className="absolute right-1 top-1/2 inline-flex size-11 -translate-y-1/2 cursor-pointer items-center justify-center text-muted hover:text-primary focus-visible:outline-2 focus-visible:outline-accent"><X className="size-4" aria-hidden="true" /></button> : null}
          </div>
        </div>
        <p aria-live="polite" className="text-sm text-muted">{filtered.length} {filtered.length === 1 ? "artikel" : "artikelen"}</p>
      </div>
      <div className="mt-7 flex flex-wrap gap-2" aria-label="Filter op onderwerp">
        {knowledgeCategories.map((item) => (
          <button key={item} type="button" aria-pressed={category === item} onClick={() => setCategory(item)} className={cn("min-h-11 cursor-pointer rounded-full border px-4 font-heading text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent", category === item ? "border-primary bg-primary text-white" : "border-line-strong bg-white text-primary hover:border-primary")}>{item}</button>
        ))}
      </div>
      {filtered.length ? (
        <div className="mt-8 grid gap-x-12 md:grid-cols-2">
          {filtered.map((article) => <ArticleCard key={article.slug} article={article} />)}
        </div>
      ) : (
        <div className="mt-10 border-y border-line-strong py-12">
          <h2 className="font-heading text-2xl font-semibold text-primary">Geen artikelen gevonden</h2>
          <p className="mt-3 text-muted">Probeer een ander onderwerp of wis de filters.</p>
          <button type="button" onClick={() => { setQuery(""); setCategory("Alles"); }} className="mt-5 min-h-12 cursor-pointer rounded-full bg-primary px-6 font-heading text-sm font-bold text-white hover:bg-secondary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent">Toon alle artikelen</button>
        </div>
      )}
    </div>
  );
}
