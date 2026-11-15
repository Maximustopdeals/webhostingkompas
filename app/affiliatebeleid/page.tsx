import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { Container } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/Button";
import { createMetadata } from "@/lib/metadata";
import { affiliateConfig } from "@/lib/affiliateConfig";

export const metadata: Metadata = createMetadata("Affiliatebeleid", "Lees hoe WebhostingKompas gebruikmaakt van affiliate-links, hoe vergoedingen werken en hoe we commerciële samenwerkingen vermelden.", "/affiliatebeleid/");

export default function AffiliatePolicyPage() {
  return (
    <>
      <PageHero title="Affiliatebeleid." intro="WebhostingKompas kan een vergoeding ontvangen wanneer een bezoeker via een gemarkeerde link een dienst afsluit. Op deze pagina lees je wat dat betekent voor jou en voor onze redactie." breadcrumbs={[{ name: "Affiliatebeleid" }]} />
      <Container className="py-16 sm:py-20"><div className="prose-content"><h2>Wat is affiliate marketing?</h2><p>Bij affiliate marketing verwijst een website naar een product of dienst met een speciale link. Als je via die link een aankoop doet, kan de verwijzende website een vergoeding van de aanbieder ontvangen. De link maakt het voor de aanbieder mogelijk om de verwijzing te herkennen.</p><h2>Onze samenwerking met Cloud86</h2><p>WebhostingKompas heeft een commerciële samenwerking met Cloud86. Bij relevante artikelen en aanbevelingen vermelden we die relatie. Links die naar Cloud86 verwijzen kunnen als affiliate-link zijn ingericht en worden technisch als sponsored gemarkeerd.</p><p>Een dergelijke verwijzing hoeft voor jou geen extra kosten te veroorzaken. De prijs, looptijd en voorwaarden die je bij de provider ziet, blijven bepalend voor je overeenkomst. Controleer die gegevens altijd voordat je bestelt.</p><h2>Wat een vergoeding niet betekent</h2><p>Een commerciële samenwerking is geen bewijs dat een provider voor iedereen de beste keuze is. We proberen daarom niet om iedere vraag naar hetzelfde product te sturen. Geschiktheid hangt af van je website, technische behoeften, beheer, support en budget.</p><ul><li>We publiceren geen fictieve reviews of verzonnen testresultaten.</li><li>We gebruiken geen kunstmatige urgentie of verborgen verkoopmeldingen.</li><li>We onderscheiden praktijkervaring van productinformatie van de provider.</li><li>We plaatsen affiliate-links alleen waar ze inhoudelijk relevant zijn.</li></ul><h2>Actualiteit en voorwaarden</h2><p>Providers kunnen prijzen, pakketten en actievoorwaarden wijzigen. Bij gecontroleerde prijsinformatie vermelden we een datum. De actuele informatie op de website van de provider is bij je aankoop leidend.</p><p>Ook voor promotie gelden regels van het affiliateprogramma. WebhostingKompas dient actuele programmavoorwaarden te controleren voordat nieuwe advertentie- of promotiemethoden worden gebruikt.</p><h2>Vragen of een correctie</h2><p>Zie je een onjuiste prijs of onduidelijke vermelding? Laat dit weten via de contactpagina. Vermeld de pagina en welke informatie volgens jou niet klopt.</p></div><div className="mt-10 flex flex-wrap gap-4"><ButtonLink href="/contact/">Meld een correctie</ButtonLink><ButtonLink href={affiliateConfig.cloud86.url} variant="secondary" sponsored>Bezoek Cloud86</ButtonLink></div></Container>
    </>
  );
}
