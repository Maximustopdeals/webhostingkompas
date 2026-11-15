import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ButtonLink } from "@/components/ui/Button";
import { CallToAction } from "@/components/ui/CallToAction";
import { Faq } from "@/components/ui/Faq";
import { createMetadata } from "@/lib/metadata";

export const metadata: Metadata = createMetadata("Webhosting kiezen en begrijpen", "Lees wat webhosting is, welke hostingvormen er zijn en hoe je pakketten vergelijkt op techniek, service en totale kosten.", "/webhosting/");

export default function WebhostingPage() {
  return (
    <>
      <PageHero title="Webhosting die past bij je website." intro="Hosting is het technische fundament van je website. Op deze pagina lees je welke onderdelen belangrijk zijn, zonder je door een lijst met jargon te leiden." breadcrumbs={[{ name: "Webhosting" }]} aside={<div className="border-l-2 border-accent pl-5"><p className="font-heading font-bold text-primary">Kort samengevat</p><p className="mt-2 text-sm leading-6 text-muted">Kies eerst de juiste hostingvorm. Vergelijk daarna capaciteit, beheer, support en het tarief na de eerste periode.</p></div>} />
      <Container className="py-16 sm:py-24">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5"><SectionHeading label="De basis" title="Wat regelt een hostingprovider?" /></div>
          <div className="lg:col-span-7">
            <p className="text-xl leading-9 text-ink">Een provider zorgt voor de serveromgeving waar je websitebestanden en database draaien. Ook netwerk, basisbeveiliging en de beheeromgeving horen daarbij.</p>
            <p className="mt-5 leading-7 text-muted">Dat betekent niet dat alles rond je website automatisch wordt geregeld. Updates van WordPress, de kwaliteit van je code en het beheer van gebruikers kunnen nog steeds jouw verantwoordelijkheid zijn. Bij managed hosting kan de provider meer overnemen. Laat die grens altijd concreet omschrijven.</p>
            <Link href="/kennisbank/wat-is-webhosting/" className="mt-6 inline-flex min-h-11 items-center gap-2 font-heading text-sm font-bold text-primary hover:text-accent-strong focus-visible:outline-2 focus-visible:outline-accent">Lees de volledige uitleg<ArrowRight className="size-4" aria-hidden="true" /></Link>
          </div>
        </div>
      </Container>
      <section className="bg-white py-16 sm:py-24">
        <Container>
          <SectionHeading label="Hostingvormen" title="Van gedeelde ruimte tot een eigen virtuele server." description="De juiste keuze hangt samen met technische vrijheid, beheer en de belasting van je website." />
          <div role="region" tabIndex={0} aria-label="Overzicht hostingvormen, horizontaal scrollbaar op kleine schermen" className="mt-10 overflow-x-auto border-y border-line-strong focus-visible:outline-2 focus-visible:outline-accent">
            <table className="w-full min-w-[680px] border-collapse text-left">
              <thead><tr className="border-b border-line-strong bg-blue-soft font-heading text-sm text-primary"><th scope="col" className="p-5">Vorm</th><th scope="col" className="p-5">Past vaak bij</th><th scope="col" className="p-5">Belangrijkste aandacht</th></tr></thead>
              <tbody>
                <tr className="border-b border-line"><th scope="row" className="p-5 font-heading text-lg text-primary">Shared hosting</th><td className="p-5 text-muted">Compacte websites, blogs en startende ondernemers</td><td className="p-5 text-muted">Capaciteit, fair use en opschalen</td></tr>
                <tr className="border-b border-line"><th scope="row" className="p-5 font-heading text-lg text-primary">Managed hosting</th><td className="p-5 text-muted">Eigenaren die beheer en specialistische hulp willen uitbesteden</td><td className="p-5 text-muted">Welke taken zijn werkelijk inbegrepen</td></tr>
                <tr><th scope="row" className="p-5 font-heading text-lg text-primary">VPS-hosting</th><td className="p-5 text-muted">Maatwerk, applicaties en zwaardere technische eisen</td><td className="p-5 text-muted">Serverbeheer, monitoring en herstel</td></tr>
              </tbody>
            </table>
          </div>
          <div className="mt-6 flex flex-wrap gap-5"><Link href="/kennisbank/wat-is-shared-hosting/" className="font-semibold text-accent-strong underline underline-offset-4">Shared hosting uitgelegd</Link><Link href="/kennisbank/wat-is-vps-hosting/" className="font-semibold text-accent-strong underline underline-offset-4">VPS-hosting uitgelegd</Link></div>
        </Container>
      </section>
      <section className="py-16 sm:py-24">
        <Container>
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5"><SectionHeading label="Vergelijk slim" title="Zeven punten voor je shortlist." /></div>
            <div className="lg:col-span-7">
              <ul className="border-t border-line-strong">{["Past de servertechniek bij je CMS of applicatie?", "Hoeveel websites, databases en opslag zijn toegestaan?", "Zijn SSL en bruikbare back-ups inbegrepen?", "Wat zijn de regels voor dataverkeer en capaciteit?", "Welke support krijg je en op welke tijden?", "Wat betaal je na de introductieperiode?", "Kun je opschalen of verhuizen zonder onnodige drempels?"].map((item) => <li key={item} className="flex gap-3 border-b border-line py-4 leading-7 text-ink"><Check className="mt-1 size-5 shrink-0 text-accent-strong" aria-hidden="true" />{item}</li>)}</ul>
              <div className="mt-7"><ButtonLink href="/hosting-vergelijken/">Gebruik de vergelijkingsgids</ButtonLink></div>
            </div>
          </div>
        </Container>
      </section>
      <section className="bg-white py-16 sm:py-24"><Container><div className="grid gap-10 lg:grid-cols-12"><div className="lg:col-span-4"><SectionHeading title="Veelgestelde vragen" /></div><div className="lg:col-span-8"><Faq items={[{ question: "Is goedkope webhosting automatisch slecht?", answer: "Nee. Een laag tarief kan prima passen bij een compacte website. Controleer wel de capaciteit, voorwaarden, ondersteuning en verlengprijs. De geschiktheid hangt van het geheel af." }, { question: "Heb ik een domeinnaam en hosting bij dezelfde partij nodig?", answer: "Nee. Je kunt een domein bij de ene partij registreren en hosting bij de andere afnemen. Via DNS verbind je de diensten. Zorg wel dat je beide beheeromgevingen goed kunt benaderen." }, { question: "Hoeveel opslag heb ik nodig?", answer: "Controleer eerst je huidige verbruik. Een compacte website gebruikt vaak weinig, maar mailboxen, media en back-ups kunnen opslag laten groeien. Kies niet op opslag alleen, want rekenkracht en geheugen zijn ook belangrijk." }]} /></div></div></Container></section>
      <CallToAction />
    </>
  );
}
