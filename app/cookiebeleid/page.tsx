import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { Container } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/Button";
import { createMetadata } from "@/lib/metadata";
import { siteConfig } from "@/lib/siteConfig";

export const metadata: Metadata = createMetadata("Cookiebeleid", "Lees welke cookies en vergelijkbare technieken de huidige versie van WebhostingKompas gebruikt en wat er geldt bij externe links.", "/cookiebeleid/");

export default function CookiePage() {
  return <><PageHero title="Cookiebeleid." intro="WebhostingKompas gebruikt in de huidige versie geen eigen analytische of marketingcookies. Daarom toont de website nu geen onnodige toestemmingsbanner." breadcrumbs={[{ name: "Cookiebeleid" }]} /><Container className="py-16 sm:py-20"><div className="prose-content"><p><strong>Laatst bijgewerkt:</strong> {siteConfig.reviewedOn}.</p><h2>Cookies op WebhostingKompas</h2><p>Deze statische website plaatst zelf geen cookies voor analyse, personalisatie of advertenties. Er zijn geen ingebouwde socialmediaplugins, advertentiepixels of externe analysetools actief.</p><h2>Technische gegevens en hosting</h2><p>Een publicatieplatform kan technisch noodzakelijke gegevens verwerken om verzoeken af te leveren en misbruik te voorkomen. Dat is niet hetzelfde als een marketingcookie. De precieze inrichting hangt af van de omgeving waarin de website wordt gepubliceerd.</p><h2>Externe websites</h2><p>Links naar Cloud86, WebBoost Partner of andere websites openen een aparte omgeving. Daar kunnen eigen cookies worden gebruikt volgens het beleid van die partij. Een affiliate-link kan bovendien helpen om de verwijzing van WebhostingKompas te herkennen.</p><h2>Toekomstige wijzigingen</h2><p>Voegt WebhostingKompas later niet-noodzakelijke cookies toe, dan moeten dit beleid en de toestemmingsflow eerst worden aangepast. Bezoekers moeten dan vooraf een echte keuze krijgen, zonder vooraf aangevinkte toestemming.</p></div><div className="mt-10"><ButtonLink href="/privacyverklaring/" variant="secondary">Lees de privacyverklaring</ButtonLink></div></Container></>;
}
