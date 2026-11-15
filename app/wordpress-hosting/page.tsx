import type { Metadata } from "next";
import Link from "next/link";
import { Check } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ButtonLink } from "@/components/ui/Button";
import { Cloud86Banner } from "@/components/hosting/Cloud86Banner";
import { AffiliateDisclosure } from "@/components/hosting/AffiliateDisclosure";
import { CallToAction } from "@/components/ui/CallToAction";
import { createMetadata } from "@/lib/metadata";

export const metadata: Metadata = createMetadata("WordPress-hosting kiezen", "Lees waar je bij WordPress-hosting op moet letten: PHP, caching, updates, staging, back-ups en gespecialiseerde support.", "/wordpress-hosting/");

export default function WordPressHostingPage() {
  return (
    <>
      <PageHero title="WordPress-hosting die meer is dan een label." intro="WordPress werkt op veel hostingplatforms. Het verschil zit in de afstemming op jouw website, de kwaliteit van het beheer en de hulp die je krijgt als er iets niet werkt." breadcrumbs={[{ name: "WordPress-hosting" }]} />
      <Container className="py-16 sm:py-24">
        <div className="grid gap-12 lg:grid-cols-12"><div className="lg:col-span-5"><SectionHeading label="Technische basis" title="Waar heeft WordPress behoefte aan?" /></div><div className="lg:col-span-7"><p className="text-xl leading-9 text-ink">WordPress gebruikt PHP en een database. Daarnaast bepalen thema’s, plug-ins, media en het aantal dynamische verzoeken hoe zwaar je website is.</p><p className="mt-5 leading-7 text-muted">Kies daarom niet op ‘WordPress’ in de pakketnaam alleen. Controleer ondersteuning voor actuele en beveiligde PHP-versies, voldoende geheugen, caching en een database die bij je website past. Vraag ook hoe de provider omgaat met updates en herstel.</p><Link href="/kennisbank/wat-is-wordpress-hosting/" className="mt-6 inline-flex min-h-11 items-center font-heading text-sm font-bold text-accent-strong underline underline-offset-4">Lees de technische basisuitleg</Link></div></div>
      </Container>
      <section className="bg-white py-16 sm:py-24"><Container><SectionHeading label="Functies met praktische waarde" title="Wat helpt je echt bij het beheer?" /><div className="mt-10 grid gap-x-12 md:grid-cols-2">{[["Caching", "Server- of applicatiecache kan herhaalde verwerkingsstappen verminderen. Test wel of formulieren, inloggen en winkelwagentjes correct blijven werken."],["Staging", "Een aparte testomgeving helpt je om updates en wijzigingen te controleren voordat bezoekers ze zien."],["Back-ups", "Vraag hoe vaak kopieën worden gemaakt, hoe lang ze blijven en of je zelf een versie kunt terugzetten."],["WordPress-support", "Leg vast of support alleen het hostingplatform dekt of ook problemen met WordPress, thema’s en plug-ins."]].map(([title,text]) => <div key={title} className="border-t border-line-strong py-6"><h3 className="font-heading text-xl font-semibold text-primary">{title}</h3><p className="mt-3 leading-7 text-muted">{text}</p></div>)}</div></Container></section>
      <section className="py-16 sm:py-24"><Container><div className="grid gap-12 lg:grid-cols-12"><div className="lg:col-span-5"><SectionHeading label="Standaard of managed" title="Welke beheervorm past bij jou?" /></div><div className="lg:col-span-7"><div className="grid gap-8 sm:grid-cols-2"><div><h3 className="font-heading text-xl font-semibold text-primary">Standaard webhosting</h3><p className="mt-3 leading-7 text-muted">Je krijgt een geschikt platform en voert zelf het applicatiebeheer uit. Dit kan passen als je ervaring hebt en kosten wilt beheersen.</p></div><div><h3 className="font-heading text-xl font-semibold text-primary">Managed WordPress</h3><p className="mt-3 leading-7 text-muted">De provider neemt afgesproken taken over. Vergelijk niet de naam, maar de concrete dienstverlening en reactietijden.</p></div></div><ul className="mt-8 border-t border-line-strong">{["Wie installeert en controleert updates?", "Wie lost een plug-inconflict op?", "Is hulp bij snelheidsproblemen inbegrepen?", "Welke taken blijven altijd bij jou?"].map(item => <li key={item} className="flex gap-3 border-b border-line py-4"><Check className="mt-1 size-5 shrink-0 text-accent-strong" aria-hidden="true" />{item}</li>)}</ul></div></div></Container></section>
      <section className="bg-white py-16 sm:py-24"><Container><SectionHeading label="Cloud86 voor WordPress" title="Bekijk het aanbod met de juiste vragen erbij." description="Cloud86 biedt standaard hosting voor WordPress en een managed variant. Op de officiële pagina wordt Managed Hosting voor WordPress vanaf € 7,95 per maand vermeld. Controleer vooraf welke ondersteuning jouw pakket dekt." /><div className="mt-10"><Cloud86Banner /></div><div className="mt-5 max-w-4xl"><AffiliateDisclosure /></div><div className="mt-7"><ButtonLink href="/cloud86-review/" variant="secondary">Lees onze Cloud86 review</ButtonLink></div></Container></section>
      <CallToAction title="Weet je of jouw WordPress-site beheer of capaciteit nodig heeft?" text="Gebruik de keuzehulp als vertrekpunt en lees daarna de vergelijkingscriteria voor een zorgvuldige keuze." />
    </>
  );
}
