import type { Metadata } from "next";
import { Check } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ButtonLink } from "@/components/ui/Button";
import { PricingTable } from "@/components/hosting/PricingTable";
import { Cloud86Banner } from "@/components/hosting/Cloud86Banner";
import { AffiliateDisclosure } from "@/components/hosting/AffiliateDisclosure";
import AffiliateLink from "@/components/ui/AffiliateLink"; // <-- NIEUWE IMPORT
import { createMetadata } from "@/lib/metadata";
import { affiliateConfig } from "@/lib/affiliateConfig";
import { siteConfig } from "@/lib/siteConfig";

export const metadata: Metadata = createMetadata("Cloud86 webhosting en pakketten", "Bekijk Cloud86 Start, Medium en Power met gecontroleerde introductieprijzen, reguliere tarieven en praktische keuzevragen.", "/cloud86-webhosting/");

export default function Cloud86WebhostingPage() {
  return (
    <>
      <PageHero title="Cloud86 webhosting onder de loep." intro="Start, Medium of Power? De pakketnaam is pas het begin. Kijk naar je technische behoefte, de gewenste ondersteuning en de totale kosten na de eerste looptijd." breadcrumbs={[{ name: "Vergelijken", href: "/hosting-vergelijken/" }, { name: "Cloud86 webhosting" }]} aside={<p className="text-sm leading-6 text-muted">Prijzen en voorwaarden gecontroleerd op <strong className="text-primary">{siteConfig.reviewedOn}</strong>.</p>} />
      <Container className="py-8"><AffiliateDisclosure /></Container>
      <section className="pb-16 pt-8 sm:pb-24"><Container><SectionHeading label="Pakketten" title="Drie webhostingniveaus, eerlijk geprijsd naast elkaar." description="Cloud86 toont lagere introductietarieven bij een langere eerste looptijd. De tabel bevat daarom zowel het totaalbedrag als het reguliere maandtarief." /><div className="mt-10"><PricingTable /></div></Container></section>
      <section className="bg-white py-16 sm:py-24"><Container><div className="grid gap-12 lg:grid-cols-12"><div className="lg:col-span-5"><SectionHeading label="Welk pakket past?" title="Laat je website de keuze bepalen." /></div><div className="lg:col-span-7"><p className="text-xl leading-9 text-ink">We koppelen geen pakket aan een verzonnen aantal bezoekers. Zelfs twee websites met evenveel verkeer kunnen door hun techniek een heel andere belasting veroorzaken.</p><ul className="mt-7 border-t border-line-strong">{["Hoeveel websites en databases wil je plaatsen?", "Hoeveel opslag gebruiken bestanden, media en e-mail nu?", "Draait de website op WordPress of andere dynamische software?", "Zijn er pieken door campagnes, webshopacties of geplande publicaties?", "Kun je later upgraden zonder ingrijpende verhuizing?"].map(item => <li key={item} className="flex gap-3 border-b border-line py-4 leading-7"><Check className="mt-1 size-5 shrink-0 text-accent-strong" aria-hidden="true" />{item}</li>)}</ul><p className="mt-5 text-sm leading-6 text-muted">Controleer actuele limieten per pakket op de officiële Cloud86-pagina. We nemen geen specificaties over uit secundaire bronnen wanneer de providerpagina ze niet eenduidig toont.</p></div></div></Container></section>
      <section className="py-16 sm:py-24"><Container><SectionHeading label="Voorwaarden" title="Vier zaken om vóór bestellen te controleren." /><div className="mt-10 grid gap-x-12 md:grid-cols-2">{[["Looptijd", "Het laagste maandbedrag hoort bij 36 maanden. Beoordeel of die eerste periode past bij je behoefte aan flexibiliteit."],["Btw en totaal", "De getoonde prijzen zijn exclusief btw. Gebruik het totaalbedrag van de eerste periode in je vergelijking."],["Verlenging", "Na de eerste looptijd geldt het reguliere tarief. Cloud86 vermeldt dat pakketten daarna maandelijks opzegbaar zijn."],["Geld terug", "De provider vermeldt 30 dagen niet goed, geld terug bij webhosting. Lees de actuele voorwaarden en uitzonderingen."]].map(([title,text]) => <div key={title} className="border-t border-line-strong py-6"><h3 className="font-heading text-xl font-semibold text-primary">{title}</h3><p className="mt-3 leading-7 text-muted">{text}</p></div>)}</div></Container></section>
      <section className="bg-white py-16 sm:py-24"><Container><div className="grid gap-12 lg:grid-cols-12"><div className="lg:col-span-5"><SectionHeading label="Meer beheer" title="Wanneer bekijk je Managed WordPress?" /></div><div className="lg:col-span-7"><p className="leading-7 text-muted">Cloud86 presenteert Managed Hosting voor WordPress als een aparte optie met extra WordPress-ondersteuning en meer beheer. Op de gecontroleerde pagina wordt een tarief vanaf € 7,95 per maand genoemd. Controleer of dat een introductie- of regulier tarief is en welke diensten jouw gekozen variant omvat.</p><p className="mt-5 leading-7 text-muted">Managed hosting is vooral zinvol als je taken zoals technische optimalisatie en WordPress-specifieke probleemoplossing bewust wilt uitbesteden. Laat de dienstverlening niet op de naam alleen beoordelen.</p><ButtonLink href="/wordpress-hosting/" variant="text" className="mt-6">Lees onze WordPress-hostinggids</ButtonLink></div></div></Container></section>
      <section className="py-16 sm:py-24">
        <Container>
          <Cloud86Banner />
          <div className="mt-7 flex flex-wrap items-center gap-5">
            
            {/* AANGEPASTE AFFILIATE LINK */}
            <AffiliateLink 
              href={affiliateConfig.cloud86.webhostingUrl} 
              provider="Cloud86"
              placement="cloud86-webhosting-bottom"
              className="inline-flex min-h-11 items-center font-heading text-sm font-bold text-primary underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-accent"
            >
              Controleer het actuele aanbod
            </AffiliateLink>
            
            <ButtonLink href="/cloud86-review/" variant="text">Lees onze volledige review</ButtonLink>
          </div>
        </Container>
      </section>
    </>
  );
}
