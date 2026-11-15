import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { Container } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/Button";
import { createMetadata } from "@/lib/metadata";
import { siteConfig } from "@/lib/siteConfig";

export const metadata: Metadata = createMetadata("Privacyverklaring", "Lees hoe deze versie van WebhostingKompas omgaat met persoonsgegevens, externe links en contact via WebBoost Partner.", "/privacyverklaring/");

export default function PrivacyPage() {
  return (
    <>
      <PageHero title="Privacyverklaring." intro="Deze verklaring beschrijft de gegevensverwerking van de huidige, statische versie van WebhostingKompas. We publiceren bewust geen verzonnen bedrijfsgegevens of niet-actieve verwerkingen." breadcrumbs={[{ name: "Privacyverklaring" }]} />
      <Container className="py-16 sm:py-20"><div className="prose-content"><p><strong>Laatst bijgewerkt:</strong> {siteConfig.reviewedOn}.</p><h2>Gegevens bij het bezoeken van de website</h2><p>WebhostingKompas gebruikt in deze versie geen eigen analyse- of marketingtracking en bevat geen contactformulier dat gegevens op een WebhostingKompas-server opslaat. De technische hostingpartij die de website publiceert kan standaard serverlogboeken verwerken om de website veilig en bereikbaar te houden. Die verwerking hangt af van de gekozen publicatieomgeving.</p><h2>Contact via WebBoost Partner</h2><p>De contactpagina verwijst naar WebBoost Partner. Als je een e-mail stuurt, verwerk je zelf je naam, e-mailadres en de inhoud van je bericht in die e-mail. Voor de verdere verwerking van je bericht gelden de contact- en privacyafspraken van WebBoost Partner.</p><h2>Externe links en affiliate-links</h2><p>Als je op een externe link klikt, verlaat je WebhostingKompas. De bezochte partij kan eigen logboeken, cookies of andere technieken gebruiken. Bij een affiliate-link kan de provider of het affiliatenetwerk herkennen dat je via WebhostingKompas bent verwezen. Raadpleeg de privacy- en cookieverklaring van die partij voor details.</p><h2>Jouw keuzes en rechten</h2><p>Heb je via WebBoost Partner contact opgenomen en wil je informatie over je bericht, correctie of verwijdering bespreken, gebruik dan het contactadres op onze contactpagina. Voor gegevens bij een externe provider kun je rechtstreeks bij die organisatie terecht.</p><h2>Wijzigingen in deze verklaring</h2><p>Als WebhostingKompas later formulieren, analyses, nieuwsbrieven of andere diensten toevoegt, moet deze verklaring vóór gebruik worden aangepast. Ook moet dan worden beoordeeld welke toestemming, bewaartermijnen en verwerkingsafspraken nodig zijn.</p></div><div className="mt-10 flex flex-wrap gap-4"><ButtonLink href="/contact/" variant="secondary">Neem contact op</ButtonLink><ButtonLink href="/cookiebeleid/" variant="text">Lees het cookiebeleid</ButtonLink></div></Container>
    </>
  );
}
