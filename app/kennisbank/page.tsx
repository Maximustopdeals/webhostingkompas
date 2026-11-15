import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { Container } from "@/components/ui/Container";
import { KnowledgeExplorer } from "@/components/knowledge/KnowledgeExplorer";
import { createMetadata } from "@/lib/metadata";

export const metadata: Metadata = createMetadata(
  "Kennisbank over webhosting",
  "Heldere artikelen over webhosting, WordPress, snelheid, beveiliging, DNS, back-ups en overstappen van provider.",
  "/kennisbank/",
);

export default function KnowledgeBankPage() {
  return (
    <>
      <PageHero title="Hostingkennis die je verder helpt." intro="Van je eerste domeinnaam tot een zorgvuldige verhuizing. Lees praktische uitleg zonder verkooppraat en maak keuzes die passen bij jouw website." breadcrumbs={[{ name: "Kennisbank" }]} />
      <Container className="py-14 sm:py-20">
        <KnowledgeExplorer />
      </Container>
    </>
  );
}
