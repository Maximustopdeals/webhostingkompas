import type { Metadata } from "next";
import Link from "next/link";
import { Check, Minus } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { HostingAdvisor } from "@/components/hosting/HostingAdvisor";
import { PricingTable } from "@/components/hosting/PricingTable";
import { AffiliateDisclosure } from "@/components/hosting/AffiliateDisclosure";
import { Faq } from "@/components/ui/Faq";
import { createMetadata } from "@/lib/metadata";

export const metadata: Metadata = createMetadata("Webhosting vergelijken op prijs en kwaliteit", "Vergelijk webhosting op totale kosten, prestaties, beheer, back-ups en support. Gebruik de praktische keuzehulp voor een passend vertrekpunt.", "/hosting-vergelijken/");

export default function ComparePage() {
  return (
    <>
      <PageHero title="Hosting vergelijken zonder schijnzekerheid." intro="Een eerlijke vergelijking begint bij jouw website. Gebruik de keuzehulp voor een richting en leg daarna pakketten op dezelfde criteria naast elkaar." breadcrumbs={[{ name: "Hosting vergelijken" }]} />
      <section id="keuzehulp" className="py-14 sm:py-20"><Container><HostingAdvisor /></Container></section>
      <section className="bg-white py-16 sm:py-24">
        <Container>
          <SectionHeading label="Onze vergelijkingsmethode" title="Eerst geschikt, dan pas aantrekkelijk geprijsd." description="We gebruiken geen universele winnaar. Een pakket kan voor een blog passend zijn en voor een webshop onvoldoende." />
          <div className="mt-10 grid gap-x-12 md:grid-cols-2">
            {[
              ["Technische geschiktheid", "Ondersteunt het pakket je CMS, programmeeromgeving, database en gewenste ontwikkelworkflow?"],
              ["Prestaties en capaciteit", "Welke gegevens over serverreactie, rekenkracht en limieten zijn controleerbaar? Claims zonder meetmethode nemen we niet als bewijs over."],
              ["Beheer en herstel", "Zijn updates, back-ups, staging en monitoring inbegrepen? Wie voert herstel uit en hoe snel?"],
              ["Kosten en flexibiliteit", "Wat zijn de eerste en volgende contractkosten, de opzegtermijn en de mogelijkheden om op te schalen?"],
            ].map(([title, text]) => <div key={title} className="border-t border-line-strong py-6"><h3 className="font-heading text-xl font-semibold text-primary">{title}</h3><p className="mt-3 leading-7 text-muted">{text}</p></div>)}
          </div>
        </Container>
      </section>
      <section className="py-16 sm:py-24">
        <Container>
          <SectionHeading label="Rekenvoorbeeld" title="Vergelijk de totale kosten over drie jaar." description="Zo zie je wat een introductiekorting werkelijk waard is en welke kosten daarna terugkomen." />
          <div className="mt-10 grid gap-10 lg:grid-cols-12">
            <div className="border-y border-line-strong py-7 lg:col-span-7">
              <p className="font-heading text-lg font-semibold text-primary">Jouw vergelijking per aanbieder</p>
              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                <div className="bg-blue-soft p-5"><p className="text-sm text-muted">Eerste contractperiode</p><p className="mt-2 font-heading text-xl font-bold text-primary">Totaalbedrag + domein + extra’s</p></div>
                <div className="bg-green-soft p-5"><p className="text-sm text-muted">Periode daarna</p><p className="mt-2 font-heading text-xl font-bold text-primary">Regulier tarief + vaste extra’s</p></div>
              </div>
              <p className="mt-5 text-sm leading-6 text-muted">Vermeld bij ieder bedrag of het inclusief of exclusief btw is. Reken verwachte upgrades niet als zekerheid, maar noteer ze als apart scenario.</p>
            </div>
            <div className="lg:col-span-5">
              <h3 className="font-heading text-xl font-semibold text-primary">Niet iedere claim is meetbaar</h3>
              <ul className="mt-5 space-y-4">
                <li className="flex gap-3 text-muted"><Check className="mt-1 size-5 shrink-0 text-accent-strong" aria-hidden="true" />Een gepubliceerde prijs en looptijd kun je controleren.</li>
                <li className="flex gap-3 text-muted"><Check className="mt-1 size-5 shrink-0 text-accent-strong" aria-hidden="true" />Een duidelijke supporttijd kun je in voorwaarden vastleggen.</li>
                <li className="flex gap-3 text-muted"><Minus className="mt-1 size-5 shrink-0 text-muted" aria-hidden="true" />‘De snelste’ zegt weinig zonder onafhankelijke testopzet.</li>
              </ul>
            </div>
          </div>
        </Container>
      </section>
      <section className="bg-white py-16 sm:py-24">
        <Container>
          <SectionHeading label="Gecontroleerd aanbod" title="Cloud86 pakketten naast elkaar." description="Deze gegevens zijn afkomstig van de openbare Cloud86-webhostingpagina. We tonen geen onbevestigde snelheids- of capaciteitsscores." />
          <div className="mt-10"><PricingTable /></div>
          <div className="mt-7 max-w-4xl"><AffiliateDisclosure /></div>
          <Link href="/cloud86-webhosting/" className="mt-7 inline-flex min-h-11 items-center font-heading text-sm font-bold text-primary underline decoration-accent underline-offset-4 focus-visible:outline-2 focus-visible:outline-accent">Lees meer over Cloud86 webhosting</Link>
        </Container>
      </section>
      <section className="py-16 sm:py-24"><Container><div className="grid gap-10 lg:grid-cols-12"><div className="lg:col-span-4"><SectionHeading title="Veelgestelde vragen" /></div><div className="lg:col-span-8"><Faq items={[{ question: "Waarom staat er geen algemene top 10 op deze pagina?", answer: "Een ranglijst zou suggereren dat één provider voor iedereen het beste is. Zonder vergelijkbare tests en jouw specifieke eisen is zo’n uitspraak niet verantwoord. We helpen je daarom met criteria en gecontroleerde gegevens." }, { question: "Is de goedkoopste eerste periode de beste keuze?", answer: "Niet per se. Een lage prijs kan passen, maar kijk ook naar het reguliere tarief, de looptijd en wat je aan capaciteit en ondersteuning krijgt." }, { question: "Hoe actueel zijn de gegevens?", answer: "Bij prijsinformatie vermelden we de controledatum. Providers kunnen aanbiedingen tussentijds wijzigen. Controleer daarom altijd de officiële pagina voordat je bestelt." }]} /></div></div></Container></section>
    </>
  );
}
