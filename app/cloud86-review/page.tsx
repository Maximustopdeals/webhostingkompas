import type { Metadata } from "next";
import { Check, Minus } from "lucide-react";

import { PageHero } from "@/components/ui/PageHero";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ButtonLink } from "@/components/ui/Button";
import { PricingTable } from "@/components/hosting/PricingTable";
import { AffiliateDisclosure } from "@/components/hosting/AffiliateDisclosure";
import { Cloud86Banner } from "@/components/hosting/Cloud86Banner";
import { Faq } from "@/components/ui/Faq";
import AffiliateLink from "@/components/ui/AffiliateLink";

import { createMetadata } from "@/lib/metadata";
import { affiliateConfig } from "@/lib/affiliateConfig";
import { siteConfig } from "@/lib/siteConfig";

export const metadata: Metadata = createMetadata(
  "Cloud86 review en praktijkervaring",
  "Lees onze Cloud86 review met praktijkervaring, voordelen, aandachtspunten en een transparant overzicht van introductieprijzen en reguliere tarieven.",
  "/cloud86-review/"
);

export default function Cloud86ReviewPage() {
  return (
    <>
      <PageHero
        title="Cloud86 review: wat zegt de praktijk?"
        intro="Cloud86 is een commerciële partner van WebhostingKompas en een hostingprovider die we gebruiken bij meerdere websiteprojecten. In deze review combineren we die praktijkcontext met gecontroleerde productinformatie en aandachtspunten voor uw keuze."
        breadcrumbs={[
          { name: "Vergelijken", href: "/hosting-vergelijken/" },
          { name: "Cloud86 review" },
        ]}
        aside={
          <div className="border-t border-line-strong pt-5">
            <p className="text-sm text-muted">
              Productinformatie gecontroleerd op
            </p>
            <p className="mt-1 font-heading font-bold text-primary">
              {siteConfig.reviewedOn}
            </p>
            <p className="mt-3 text-sm text-muted">
              Geen fictieve beoordeling of onbevestigde testresultaten.
            </p>
          </div>
        }
      />

      <Container className="py-8">
        <AffiliateDisclosure />
      </Container>

      <section className="pb-16 pt-8 sm:pb-24">
        <Container>
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <SectionHeading
                label="Onze conclusie"
                title="Een relevante optie, geen automatische winnaar."
              />
            </div>

            <div className="lg:col-span-7">
              <p className="text-xl leading-9 text-ink">
                Cloud86 kan een passende optie zijn voor Nederlandse
                ondernemers en website-eigenaren die een webhostingpakket
                zoeken en willen kiezen tussen standaard hosting en een
                managed WordPress-oplossing.
              </p>

              <p className="mt-5 leading-7 text-muted">
                Onze praktijkervaring komt voort uit het onderbrengen van
                meerdere klantwebsites via WebBoost Partner. Dat geeft
                context bij onze keuze voor deze provider, maar is geen
                onafhankelijke vergelijkende test. We presenteren daarom
                geen algemene snelheidswinst, uptimepercentage of
                supportscore.
              </p>

              <p className="mt-5 leading-7 text-muted">
                Kijk bij uw keuze niet alleen naar het eerste maandbedrag.
                Het pakket, de eerste contractperiode, het reguliere tarief
                en de dienstverlening moeten samen bij uw website passen.
              </p>
            </div>
          </div>
        </Container>
      </section>

      <section className="bg-white py-16 sm:py-24">
        <Container>
          <div className="grid gap-12 lg:grid-cols-2">
            <div>
              <SectionHeading title="Wat er voor Cloud86 pleit" />

              <ul className="mt-8 border-t border-line-strong">
                {[
                  "Keuze uit drie standaard webhostingpakketten: Start, Medium en Power.",
                  "Een afzonderlijke managed optie voor WordPress-gebruikers.",
                  "Introductieprijzen en reguliere tarieven zijn afzonderlijk te vergelijken.",
                  "De provider vermeldt een geld-teruggarantie van 30 dagen voor webhosting.",
                  "We hebben praktijkervaring met meerdere websites die bij Cloud86 zijn ondergebracht.",
                ].map((item) => (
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
            </div>

            <div>
              <SectionHeading title="Waar u bewust op moet letten" />

              <ul className="mt-8 border-t border-line-strong">
                {[
                  "De laagste introductieprijs geldt uitsluitend voor Start bij een looptijd van 36 maanden.",
                  "Bij een kortere eerste looptijd gelden andere introductieprijzen.",
                  "Na de introductieperiode betaalt u het reguliere tarief.",
                  "De geschiktheid van een pakket hangt af van uw websites, opslaggebruik en technische belasting.",
                  "Managed WordPress is een afzonderlijk aanbod met eigen tarieven en dienstverlening.",
                  "Een commerciële samenwerking betekent niet dat Cloud86 voor iedere website de beste keuze is.",
                ].map((item) => (
                  <li
                    key={item}
                    className="flex gap-3 border-b border-line py-4 leading-7"
                  >
                    <Minus
                      className="mt-1 size-5 shrink-0 text-muted"
                      aria-hidden="true"
                    />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Container>
      </section>

      <section className="py-16 sm:py-24">
        <Container>
          <SectionHeading
            label="Kosten"
            title="Vergelijk de introductieprijs met het reguliere tarief."
            description="De tabel toont de maandprijzen én de totale kosten van de eerste contractperiode. Zo ziet u wat Start, Medium en Power bij verschillende looptijden kosten."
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
                label="Praktijkervaring"
                title="Waarom we Cloud86 bij projecten overwegen."
              />
            </div>

            <div className="lg:col-span-7">
              <p className="leading-7 text-muted">
                Bij verschillende klantprojecten is voor Cloud86 gekozen.
                Die keuze maakt deel uit van een bredere beoordeling van
                hosting, websiteontwikkeling en beheer. We kijken daarbij
                naar de technische behoefte van de website, de gewenste
                ondersteuning en de kosten over een langere periode.
              </p>

              <p className="mt-5 leading-7 text-muted">
                We publiceren hier bewust geen klantnamen, gemiddelde
                laadtijden of supportervaringen. Die gegevens zijn voor deze
                review niet afzonderlijk en volgens een vaste methode
                onderzocht. Onze praktijkervaring is dus relevante context,
                maar geen vervanging voor een onafhankelijke test.
              </p>

              <ButtonLink
                href="/hosting-vanuit-de-praktijk/"
                variant="text"
                className="mt-6"
              >
                Lees hosting vanuit de praktijk
              </ButtonLink>
            </div>
          </div>
        </Container>
      </section>

      <section className="py-16 sm:py-24">
        <Container>
          <SectionHeading
            label="Alternatieven vergelijken"
            title="Neem dezelfde vragen mee naar iedere provider."
            description="Vergelijk technische geschiktheid, opslag, back-ups, support, contractduur en totale kosten. Een andere provider kan op die punten beter bij uw situatie passen."
          />

          <div className="mt-8">
            <ButtonLink href="/hosting-vergelijken/" variant="secondary">
              Open de vergelijkingsgids
            </ButtonLink>
          </div>
        </Container>
      </section>

      <section className="bg-white py-16 sm:py-24">
        <Container>
          <Cloud86Banner />

          <div className="mt-7">
            <AffiliateLink
              href={affiliateConfig.cloud86.webhostingUrl}
              provider="Cloud86"
              placement="review-bottom-text"
              className="font-heading text-sm font-bold text-primary underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-accent"
            >
              Bekijk de actuele gegevens bij Cloud86
            </AffiliateLink>
          </div>
        </Container>
      </section>

      <section className="py-16 sm:py-24">
        <Container>
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <SectionHeading title="Veelgestelde vragen" />
            </div>

            <div className="lg:col-span-8">
              <Faq
                items={[
                  {
                    question: "Is deze review betaald door Cloud86?",
                    answer:
                      "Nee, Cloud86 heeft niet betaald voor een positieve beoordeling. WebhostingKompas heeft wel een commerciële samenwerking en kan een vergoeding ontvangen wanneer u via onze affiliate-link een aankoop doet. Deze samenwerking vermelden we zichtbaar. Ze verandert niets aan de aandachtspunten die we bij uw keuze bespreken.",
                  },
                  {
                    question: "Waarom heeft de review geen sterrenscore?",
                    answer:
                      "Een score zou een nauwkeurigheid suggereren die we zonder een uniforme vergelijkende test niet kunnen onderbouwen. Daarom bespreken we concrete productinformatie, voordelen, aandachtspunten en onze praktijkcontext.",
                  },
                  {
                    question: "Is Cloud86 geschikt voor iedere WordPress-website?",
                    answer:
                      "Niet automatisch. Een eenvoudige website heeft andere behoeften dan een webshop of een website met veel dynamische functionaliteit. Vergelijk daarom de beschikbare capaciteit, het beheer, de ondersteuning en de totale kosten.",
                  },
                  {
                    question: "Geldt € 1,95 per maand voor alle Cloud86-pakketten?",
                    answer:
                      "Nee. Dit is de introductieprijs van het Start-pakket bij een eerste looptijd van 36 maanden. Medium en Power hebben andere introductieprijzen. Na de introductieperiode gelden de reguliere tarieven.",
                  },
                  {
                    question: "Wat betaal ik na de eerste contractperiode?",
                    answer:
                      "De reguliere maandtarieven die in onze prijstabel staan, zijn € 3,95 voor Start, € 7,95 voor Medium en € 15,95 voor Power. Alle bedragen zijn exclusief btw. Controleer vóór uw bestelling de actuele tarieven en voorwaarden bij Cloud86.",
                  },
                ]}
              />
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
