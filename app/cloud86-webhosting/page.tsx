import type { Metadata } from "next";
import { Check } from "lucide-react";

import { PageHero } from "@/components/ui/PageHero";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ButtonLink } from "@/components/ui/Button";
import { PricingTable } from "@/components/hosting/PricingTable";
import { Cloud86Banner } from "@/components/hosting/Cloud86Banner";
import { AffiliateDisclosure } from "@/components/hosting/AffiliateDisclosure";
import AffiliateLink from "@/components/ui/AffiliateLink";

import { createMetadata } from "@/lib/metadata";
import { affiliateConfig } from "@/lib/affiliateConfig";
import { siteConfig } from "@/lib/siteConfig";

export const metadata: Metadata = createMetadata(
  "Cloud86 webhosting en pakketten",
  "Vergelijk Cloud86 Start, Medium en Power op introductieprijzen, reguliere tarieven, looptijden en praktische verschillen.",
  "/cloud86-webhosting/"
);

const selectionQuestions = [
  "Hoeveel websites en databases wilt u plaatsen?",
  "Hoeveel opslag gebruiken bestanden, media en e-mail momenteel?",
  "Draait uw website op WordPress of andere dynamische software?",
  "Zijn er pieken door campagnes, webshopacties of geplande publicaties?",
  "Kunt u later upgraden zonder een ingrijpende verhuizing?",
];

const conditions = [
  {
    title: "Looptijd",
    text: "De laagste introductieprijs van € 1,95 per maand geldt uitsluitend voor Start bij een eerste looptijd van 36 maanden. Bij een looptijd van 12 maanden gelden andere introductieprijzen.",
  },
  {
    title: "Btw en totaalbedrag",
    text: "Alle bedragen in onze prijstabel zijn exclusief btw. Vergelijk daarom niet alleen het maandbedrag, maar ook het totale bedrag voor de eerste contractperiode.",
  },
  {
    title: "Regulier tarief",
    text: "Na de introductieperiode gelden de reguliere maandtarieven. Voor Start is dat € 3,95, voor Medium € 7,95 en voor Power € 15,95. Controleer altijd de actuele tarieven voordat u bestelt.",
  },
  {
    title: "Opzeggen en verlengen",
    text: "Cloud86 vermeldt dat de pakketten na de eerste contractperiode maandelijks opzegbaar zijn. Controleer de actuele contractvoorwaarden voor de precieze opzegtermijn en verlenging.",
  },
  {
    title: "Geld-teruggarantie",
    text: "Cloud86 vermeldt een geld-teruggarantie van 30 dagen voor webhosting. Bekijk de voorwaarden en eventuele uitzonderingen voordat u een bestelling plaatst.",
  },
];

export default function Cloud86WebhostingPage() {
  return (
    <>
      <PageHero
        title="Cloud86 webhosting onder de loep."
        intro="Start, Medium of Power? De pakketnaam is pas het begin. Kijk naar uw technische behoefte, de gewenste ondersteuning en de totale kosten na de eerste looptijd."
        breadcrumbs={[
          { name: "Vergelijken", href: "/hosting-vergelijken/" },
          { name: "Cloud86 webhosting" },
        ]}
        aside={
          <p className="text-sm leading-6 text-muted">
            Prijzen en productinformatie gecontroleerd op{" "}
            <strong className="text-primary">{siteConfig.reviewedOn}</strong>.
          </p>
        }
      />

      <Container className="py-8">
        <AffiliateDisclosure />
      </Container>

      <section className="pb-16 pt-8 sm:pb-24">
        <Container>
          <SectionHeading
            label="Pakketten"
            title="Drie webhostingniveaus, eerlijk geprijsd naast elkaar."
            description="Cloud86 biedt verschillende introductietarieven afhankelijk van de gekozen looptijd. Bekijk daarom zowel het maandbedrag als het totaalbedrag en het reguliere tarief."
          />

          <div className="mt-10">
            <PricingTable />
          </div>
        </Container>
      </section>

      <section className="bg-white py-16 sm:py-24">
        <Container>
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <SectionHeading
                label="Welk pakket past?"
                title="Laat uw website de keuze bepalen."
              />
            </div>

            <div className="lg:col-span-7">
              <p className="text-xl leading-9 text-ink">
                We koppelen geen pakket aan een verzonnen aantal bezoekers.
                Zelfs twee websites met vergelijkbaar verkeer kunnen door
                hun techniek een heel andere belasting veroorzaken.
              </p>

              <ul className="mt-7 border-t border-line-strong">
                {selectionQuestions.map((item) => (
                  <li
                    key={item}
                    className="flex gap-3 border-b border-line py-4 leading-7"
                  >
                    <Check
                      className="mt-1 size-5 shrink-0 text-accent-strong"
                      aria-hidden="true"
                    />
                    {item}
                  </li>
                ))}
              </ul>

              <p className="mt-5 text-sm leading-6 text-muted">
                Controleer de actuele opslaglimieten, aantallen websites,
                databases en overige pakketvoorwaarden op de officiële
                Cloud86-pagina. Specificaties kunnen veranderen.
              </p>
            </div>
          </div>
        </Container>
      </section>

      <section className="py-16 sm:py-24">
        <Container>
          <SectionHeading
            label="Voorwaarden"
            title="Vijf zaken om vóór bestellen te controleren."
            description="Een goede vergelijking kijkt verder dan de introductieprijs."
          />

          <div className="mt-10 grid gap-x-12 md:grid-cols-2">
            {conditions.map((item) => (
              <div
                key={item.title}
                className="border-t border-line-strong py-6"
              >
                <h3 className="font-heading text-xl font-semibold text-primary">
                  {item.title}
                </h3>
                <p className="mt-3 leading-7 text-muted">{item.text}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-white py-16 sm:py-24">
        <Container>
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <SectionHeading
                label="Meer beheer"
                title="Wanneer bekijkt u Managed WordPress?"
              />
            </div>

            <div className="lg:col-span-7">
              <p className="leading-7 text-muted">
                Cloud86 presenteert Managed Hosting voor WordPress als een
                afzonderlijke optie met aanvullende WordPress-ondersteuning
                en beheer. Dit aanbod staat los van de standaardpakketten
                Start, Medium en Power.
              </p>

              <p className="mt-5 leading-7 text-muted">
                Op de Cloud86-pagina wordt een prijs vanaf € 7,95 per maand
                genoemd. Omdat de bijbehorende looptijd en het onderscheid
                tussen introductie- en regulier tarief hier niet voldoende
                zijn vastgesteld, nemen we dit bedrag niet op als een
                rechtstreeks vergelijkbare pakketprijs. Controleer het
                actuele tarief, de looptijd en de inbegrepen dienstverlening
                bij Cloud86.
              </p>

              <p className="mt-5 leading-7 text-muted">
                Managed hosting kan interessant zijn als u bepaalde
                technische beheertaken wilt uitbesteden. Controleer wel
                welke werkzaamheden daadwerkelijk zijn inbegrepen en welke
                verantwoordelijkheid bij u blijft.
              </p>

              <ButtonLink
                href="/wordpress-hosting/"
                variant="text"
                className="mt-6"
              >
                Lees onze WordPress-hostinggids
              </ButtonLink>
            </div>
          </div>
        </Container>
      </section>

      <section className="py-16 sm:py-24">
        <Container>
          <Cloud86Banner />

          <div className="mt-7 flex flex-wrap items-center gap-5">
            <AffiliateLink
              href={affiliateConfig.cloud86.webhostingUrl}
              provider="Cloud86"
              placement="cloud86-webhosting-bottom"
              className="inline-flex min-h-11 items-center font-heading text-sm font-bold text-primary underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-accent"
            >
              Bekijk de actuele pakketten bij Cloud86
            </AffiliateLink>

            <ButtonLink href="/cloud86-review/" variant="text">
              Lees onze volledige review
            </ButtonLink>
          </div>
        </Container>
      </section>
    </>
  );
}
