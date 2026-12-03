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
import AffiliateLink from "@/components/ui/AffiliateLink"; // <-- NIEUWE IMPORT

import { createMetadata } from "@/lib/metadata";
import { affiliateConfig } from "@/lib/affiliateConfig";
import { siteConfig } from "@/lib/siteConfig";

export const metadata: Metadata = createMetadata(
  "Cloud86 review en praktijkervaring",
  "Lees onze transparante Cloud86 review met praktijkervaring, voordelen, aandachtspunten en gecontroleerde pakketprijzen.",
  "/cloud86-review/"
);

export default function Cloud86ReviewPage() {
  return (
    <>
      <PageHero
        title="Cloud86 review: wat zegt de praktijk?"
        intro="Cloud86 is een belangrijke affiliatepartner én een provider die we gebruiken bij meerdere websiteprojecten. In deze review lees je wat die ervaring wel en niet zegt, naast gecontroleerde productinformatie."
        breadcrumbs={[
          { name: "Vergelijken", href: "/hosting-vergelijken/" },
          { name: "Cloud86 review" },
        ]}
        aside={
          <div className="border-t border-line-strong pt-5">
            <p className="text-sm text-muted">Productinformatie gecontroleerd op</p>
            <p className="mt-1 font-heading font-bold text-primary">
              {siteConfig.reviewedOn}
            </p>
            <p className="mt-3 text-sm text-muted">
              Geen fictieve score of onbevestigde snelheidstest.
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
                Cloud86 kan passen bij Nederlandse ondernemers en website-eigenaren die een duidelijk webhostingpakket zoeken en waarde hechten aan de keuze tussen standaard en managed dienstverlening.
              </p>
              <p className="mt-5 leading-7 text-muted">
                Onze praktijkervaring komt voort uit het onderbrengen van meerdere klantwebsites via WebBoost Partner. Dat geeft context bij de keuze, maar is geen vervanging voor een gestandaardiseerde vergelijkende test. We claimen daarom geen universele snelheidswinst, uptime of supportscore.
              </p>
              <p className="mt-5 leading-7 text-muted">
                De beslissende vraag is of het pakket, het beheer en het reguliere tarief passen bij jouw website. Gebruik de criteria hieronder om dat zelf te toetsen.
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
                  "Drie duidelijk onderscheiden webhostingpakketten.",
                  "Een aparte managed optie voor WordPress-gebruikers.",
                  "De provider noemt 30 dagen niet goed, geld terug voor webhosting.",
                  "De eerste en reguliere tarieven zijn op de verkooppagina zichtbaar.",
                  "We hebben praktijkervaring met meerdere ondergebrachte websites.",
                ].map((item) => (
                  <li key={item} className="flex gap-3 border-b border-line py-4 leading-7">
                    <Check className="mt-1 size-5 shrink-0 text-accent-strong" aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <SectionHeading title="Waar je bewust op moet letten" />
              <ul className="mt-8 border-t border-line-strong">
                {[
                  "De laagste prijs vraagt een eerste looptijd van 36 maanden.",
                  "Na de introductieperiode geldt een hoger regulier tarief.",
                  "De geschiktheid van Start, Medium of Power hangt af van jouw technische belasting.",
                  "Managed WordPress heeft een ander tarief en een eigen afbakening van support.",
                  "Een affiliatepartner zijn zegt niets over geschiktheid voor iedere website.",
                ].map((item) => (
                  <li key={item} className="flex gap-3 border-b border-line py-4 leading-7">
                    <Minus className="mt-1 size-5 shrink-0 text-muted" aria-hidden="true" />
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
            title="Introductieprijs en verlenging horen bij elkaar."
            description="De tabel maakt zichtbaar wat je in de eerste periode betaalt en welk maandtarief Cloud86 als reguliere prijs toont."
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
                Bij verschillende klantprojecten is voor Cloud86 gekozen. Die keuze past binnen een bredere beoordeling van hosting, websiteontwikkeling en beheer. We kijken daarbij naar de technische behoefte van de website, de gewenste ondersteuning en de kosten over een langere periode.
              </p>
              <p className="mt-5 leading-7 text-muted">
                We vermelden bewust geen klantnamen, gemiddelde laadtijden of supportervaringen. Die zijn binnen deze publicatie niet afzonderlijk bevestigd. Wil je weten hoe we hosting in een websiteproject betrekken, lees dan de pagina over onze praktijk.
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
            description="Vergelijk technische geschiktheid, capaciteit, back-ups, support, looptijd en totale kosten. Als een andere provider op die punten beter bij jouw situatie past, verdient die aanbieder je aandacht."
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
            {/* HIER IS DE AANGEPASTE AFFILIATE LINK */}
            <AffiliateLink
              href={affiliateConfig.cloud86.webhostingUrl}
              provider="Cloud86"
              placement="review-bottom-text"
              className="font-heading text-sm font-bold text-primary underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-accent"
            >
              Controleer actuele gegevens bij Cloud86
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
                      "Nee, de tekst is niet als betaalde review gepresenteerd. WebhostingKompas heeft wel een commerciële samenwerking en kan een vergoeding ontvangen bij een aankoop via onze link. Die relatie vermelden we zichtbaar.",
                  },
                  {
                    question: "Waarom heeft de review geen sterrenscore?",
                    answer:
                      "Een score zou precisie suggereren die zonder uniforme testmethodiek niet te onderbouwen is. We kiezen voor concrete voordelen, aandachtspunten en gecontroleerde gegevens.",
                  },
                  {
                    question: "Is Cloud86 geschikt voor iedere WordPress-website?",
                    answer:
                      "Niet automatisch. Een kleine website heeft andere behoeften dan een webshop of applicatie. Controleer capaciteit, beheer, support en kosten voor jouw situatie.",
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
