import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, CalendarCheck2 } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { StructuredData } from "@/components/seo/StructuredData";
import { articleAnchor, TableOfContents } from "@/components/knowledge/TableOfContents";
import { getKnowledgeArticle, knowledgeArticles } from "@/lib/knowledge";
import { createMetadata } from "@/lib/metadata";
import { breadcrumbSchema } from "@/lib/structuredData";
import { siteConfig } from "@/lib/siteConfig";

export function generateStaticParams() {
  return knowledgeArticles.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const article = getKnowledgeArticle(slug);
  if (!article) return {};
  return createMetadata(article.title, article.description, `/kennisbank/${article.slug}/`);
}

export default async function KnowledgeArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const article = getKnowledgeArticle(slug);
  if (!article) notFound();
  const related = knowledgeArticles.filter((item) => item.slug !== article.slug && item.category === article.category).slice(0, 2);
  const schema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.description,
    dateModified: siteConfig.reviewedOnISO,
    datePublished: siteConfig.reviewedOnISO,
    inLanguage: "nl-NL",
    mainEntityOfPage: `${siteConfig.url}/kennisbank/${article.slug}/`,
    author: { "@type": "Organization", name: siteConfig.owner, url: siteConfig.ownerUrl },
    publisher: { "@type": "Organization", name: siteConfig.name, url: siteConfig.url },
  };

  return (
    <article>
      <StructuredData data={[schema, breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Kennisbank", path: "/kennisbank/" }, { name: article.title, path: `/kennisbank/${article.slug}/` }])]} />
      <header className="border-b border-line pb-12 pt-10 sm:pb-16 sm:pt-14">
        <Container>
          <Breadcrumbs items={[{ name: "Kennisbank", href: "/kennisbank/" }, { name: article.title }]} />
          <div className="max-w-4xl">
            <p className="font-heading text-sm font-bold uppercase tracking-[0.14em] text-accent-strong">{article.category}</p>
            <h1 className="mt-5 wrap-anywhere hyphens-auto text-balance font-heading text-[clamp(2.4rem,6vw,4.8rem)] font-semibold leading-[1.04] tracking-[-0.055em] text-primary">{article.title}</h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-muted">{article.intro}</p>
            <div className="mt-7 flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted">
              <span className="inline-flex items-center gap-2"><CalendarCheck2 className="size-4 text-accent-strong" aria-hidden="true" />Gecontroleerd op {siteConfig.reviewedOn}</span>
              <span>{article.readingTime} leestijd</span>
            </div>
          </div>
        </Container>
      </header>
      <Container className="py-12 sm:py-16">
        <div className="grid gap-12 lg:grid-cols-12">
          <aside className="lg:col-span-3"><TableOfContents article={article} /></aside>
          <div className="lg:col-span-8 lg:col-start-5">
            <div className="prose-content">
              {article.sections.map((section) => (
                <section key={section.heading} aria-labelledby={articleAnchor(section.heading)}>
                  <h2 id={articleAnchor(section.heading)}>{section.heading}</h2>
                  {section.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                  {section.bullets ? <ul>{section.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}</ul> : null}
                </section>
              ))}
            </div>
            <div className="mt-12 border-y border-line-strong py-7">
              <p className="font-heading text-lg font-semibold text-primary">Twijfel je welke hosting bij dit onderwerp past?</p>
              <p className="mt-2 text-muted">Gebruik de keuzehulp voor een praktisch vertrekpunt of lees hoe wij informatie controleren.</p>
              <div className="mt-5 flex flex-wrap gap-4">
                <Link href="/hosting-vergelijken/#keuzehulp" className="inline-flex min-h-11 items-center gap-2 font-heading text-sm font-bold text-accent-strong hover:underline focus-visible:outline-2 focus-visible:outline-accent">Naar de keuzehulp<ArrowRight className="size-4" aria-hidden="true" /></Link>
                <Link href="/over-ons/#werkwijze" className="inline-flex min-h-11 items-center gap-2 font-heading text-sm font-bold text-primary hover:underline focus-visible:outline-2 focus-visible:outline-accent">Onze werkwijze</Link>
              </div>
            </div>
            {related.length ? (
              <section className="mt-12" aria-labelledby="gerelateerde-artikelen">
                <h2 id="gerelateerde-artikelen" className="font-heading text-2xl font-semibold tracking-[-0.035em] text-primary">Lees verder</h2>
                <div className="mt-5 grid gap-5 sm:grid-cols-2">
                  {related.map((item) => <Link key={item.slug} href={`/kennisbank/${item.slug}/`} className="group flex min-h-24 items-center justify-between gap-4 border-t border-line-strong py-5 font-heading font-semibold text-primary hover:text-accent-strong focus-visible:outline-2 focus-visible:outline-accent">{item.title}<ArrowRight className="size-4 shrink-0 transition-transform group-hover:translate-x-1" aria-hidden="true" /></Link>)}
                </div>
              </section>
            ) : null}
            <Link href="/kennisbank/" className="mt-10 inline-flex min-h-11 items-center gap-2 font-heading text-sm font-bold text-primary hover:text-accent-strong focus-visible:outline-2 focus-visible:outline-accent"><ArrowLeft className="size-4" aria-hidden="true" />Alle kennisbankartikelen</Link>
          </div>
        </div>
      </Container>
    </article>
  );
}
