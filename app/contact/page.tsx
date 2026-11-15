import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Mail } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ButtonLink } from "@/components/ui/Button";
import { createMetadata } from "@/lib/metadata";
import { siteConfig } from "@/lib/siteConfig";

export const metadata: Metadata = createMetadata("Contact met WebhostingKompas", "Neem contact op via WebBoost Partner voor vragen over WebhostingKompas, hostinginformatie of de praktijkachtergrond van het platform.", "/contact/");

export default function ContactPage() {
  return (
    <>
      <PageHero title="Een vraag over hosting of dit platform?" intro="WebhostingKompas is een initiatief van WebBoost Partner. Voor vragen over de inhoud, onze werkwijze of de praktijkachtergrond kun je via het bestaande contactkanaal van WebBoost Partner terecht." breadcrumbs={[{ name: "Contact" }]} />
      <Container className="py-16 sm:py-24"><div className="grid gap-12 lg:grid-cols-12"><div className="lg:col-span-5"><SectionHeading label="Contact" title="Direct naar de juiste achtergrond." /></div><div className="lg:col-span-7"><p className="text-xl leading-9 text-ink">Vermeld bij je vraag dat je via WebhostingKompas komt. Zo is direct duidelijk dat je vraag over hostinginformatie of dit platform gaat.</p><div className="mt-8 border-y border-line-strong py-7"><p className="font-heading text-sm font-bold uppercase tracking-[0.12em] text-muted">E-mail via WebBoost Partner</p><a href="mailto:info@webboostpartner.nl?subject=Vraag%20via%20WebhostingKompas" className="mt-3 inline-flex min-h-12 items-center gap-3 font-heading text-xl font-semibold text-primary underline decoration-accent underline-offset-4 focus-visible:outline-2 focus-visible:outline-accent"><Mail className="size-5" aria-hidden="true" />info@webboostpartner.nl</a><p className="mt-3 text-sm leading-6 text-muted">Dit is het openbare contactadres van WebBoost Partner, niet een afzonderlijk WebhostingKompas-supportteam.</p></div><div className="mt-7 flex flex-wrap gap-4"><ButtonLink href={siteConfig.ownerUrl}>Bezoek WebBoost Partner</ButtonLink><ButtonLink href="/hosting-vergelijken/#keuzehulp" variant="secondary">Gebruik eerst de keuzehulp</ButtonLink></div></div></div></Container>
      <section className="bg-white py-16 sm:py-24"><Container><SectionHeading title="Waar kunnen we je inhoudelijk mee helpen?" /><div className="mt-8 grid gap-x-12 md:grid-cols-2">{["Een vraag over een artikel of gebruikte informatie.", "Een correctie op een prijs, specificatie of voorwaarde.", "Een vraag over onze praktijkervaring of samenwerking.", "Een onderwerp dat een duidelijke algemene uitleg verdient."].map(item => <div key={item} className="border-t border-line-strong py-5 text-ink">{item}</div>)}</div><p className="mt-8 max-w-2xl text-sm leading-6 text-muted">Voor storingen, facturen of technische support bij een bestaand hostingpakket kun je het beste rechtstreeks contact opnemen met je eigen provider. WebhostingKompas heeft geen toegang tot klantaccounts.</p></Container></section>
      <section className="py-16 sm:py-20"><Container><Link href="/over-ons/#werkwijze" className="group flex flex-col gap-5 border-y border-line-strong py-8 sm:flex-row sm:items-center sm:justify-between focus-visible:outline-2 focus-visible:outline-accent"><div><h2 className="font-heading text-2xl font-semibold text-primary">Eerst meer weten over hoe we werken?</h2><p className="mt-2 text-muted">Lees hoe we bronnen, praktijkervaring en commerciële relaties scheiden.</p></div><ArrowUpRight className="size-6 text-primary transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" aria-hidden="true" /></Link></Container></section>
    </>
  );
}
