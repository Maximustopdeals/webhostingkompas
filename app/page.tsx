import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight, Check, Gauge, LifeBuoy, ShieldCheck, WalletCards } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Faq } from "@/components/ui/Faq";
import { CallToAction } from "@/components/ui/CallToAction";
import { CompassField } from "@/components/home/CompassField";
import { Cloud86Banner } from "@/components/hosting/Cloud86Banner";
import { AffiliateDisclosure } from "@/components/hosting/AffiliateDisclosure";
import { ArticleCard } from "@/components/knowledge/ArticleCard";
import { knowledgeArticles } from "@/lib/knowledge";
import { createMetadata } from "@/lib/metadata";
import { siteConfig } from "@/lib/siteConfig";

export const metadata: Metadata = createMetadata(
  "WebhostingKompas | De weg naar de juiste webhosting",
  "Vergelijk webhosting op prijs, prestaties en voorwaarden. Lees praktische uitleg en vind hosting die past bij jouw website of onderneming.",
  "/",
);

const topics = [
  { title: "Webhosting kiezen", text: "Begrijp pakketten, servercapaciteit en de kosten na de introductieperiode.", href: "/webhosting/" },
  { title: "Hosting vergelijken", text: "Leg prijs, beheer, support en voorwaarden op een consistente manier naast elkaar.", href: "/hosting-vergelijken/" },
  { title: "WordPress-hosting", text: "Van caching en updates tot staging en gespecialiseerde ondersteuning.", href: "/wordpress-hosting/" },
  { title: "Hosting voor ondernemers", text: "Maak afspraken over bereikbaarheid, zakelijke e-mail, veiligheid en groei.", href: "/hosting-voor-ondernemers/" },
  { title: "Website verhuizen", text: "Bereid bestanden, databases, DNS en e-mail voor op een gecontroleerde overstap.", href: "/kennisbank/overstappen-van-hostingprovider/" },
  { title: "Snelheid en beveiliging", text: "Lees wat hosting kan bijdragen en welke optimalisatie bij de website zelf begint.", href: "/kennisbank/website-snelheid-verbeteren/" },
];

const faqs = [
  { question: "Is WebhostingKompas een hostingprovider?", answer: "Nee. WebhostingKompas is een kennis- en adviesplatform. Je sluit geen hostingpakket bij ons af. Wij helpen je met uitleg, vergelijkingscriteria en transparante verwijzingen naar providers." },
  { question: "Hoe worden hostingproviders beoordeeld?", answer: "We combineren controleerbare productinformatie met duidelijk gelabelde praktijkervaring. We publiceren geen snelheidstests, scores of ervaringen die niet daadwerkelijk zijn uitgevoerd of bevestigd." },
  { question: "Is WebhostingKompas volledig onafhankelijk?", answer: "De redactionele uitleg is zelfstandig. WebhostingKompas heeft wel een commerciële samenwerking met Cloud86. Die relatie vermelden we bij relevante content en in ons affiliatebeleid. Een vergoeding is geen bewijs dat een provider voor iedereen geschikt is." },
  { question: "Welke hosting is het beste voor mij?", answer: "Dat hangt af van je website, technische wensen, beheer, groei en budget. Onze keuzehulp geeft een algemeen vertrekpunt. Voor een bedrijfskritieke applicatie is een technische beoordeling op maat verstandiger." },
];

export default function HomePage() {
  const featured = [knowledgeArticles[1], knowledgeArticles[10], knowledgeArticles[13]];
  return (
    <>
      <section className="border-b border-line bg-canvas">
        <Container>
          <div className="grid lg:grid-cols-12">
            <div className="flex flex-col justify-center py-14 pr-0 sm:py-20 lg:col-span-7 lg:min-h-[650px] lg:py-24 lg:pr-16">
              <p className="mb-7 flex items-center gap-3 font-heading text-xs font-bold uppercase tracking-[0.16em] text-primary"><span className="size-1.5 rounded-full bg-accent" aria-hidden="true" />Onafhankelijke hostingkennis<span className="h-px w-10 bg-line-strong" aria-hidden="true" /></p>
              <h1 className="max-w-4xl text-balance font-heading text-[clamp(2.8rem,6.2vw,5.7rem)] font-semibold leading-[0.99] tracking-[-0.06em] text-primary">Goede hosting begint met de juiste keuze.</h1>
              <p className="mt-7 max-w-xl text-lg leading-8 text-muted">Vergelijk hostingproviders, lees praktische uitleg en ontdek welke oplossing past bij jouw website, onderneming en technische wensen.</p>
              <div className="mt-8 flex flex-wrap items-center gap-5">
                <ButtonLink href="/hosting-vergelijken/#keuzehulp">Ontdek welke hosting past</ButtonLink>
                <Link href="/over-ons/#werkwijze" className="inline-flex min-h-12 items-center gap-2 font-heading text-sm font-bold text-primary underline decoration-line-strong underline-offset-8 hover:decoration-accent focus-visible:outline-2 focus-visible:outline-accent">Zo werken wij<ArrowRight className="size-4" aria-hidden="true" /></Link>
              </div>
              <ul className="mt-10 flex flex-wrap gap-x-6 gap-y-3 text-sm text-muted">
                {["Praktijkervaring", "Controleerbare gegevens", "Transparante samenwerking"].map((item) => <li key={item} className="inline-flex items-center gap-2"><Check className="size-4 text-accent-strong" aria-hidden="true" />{item}</li>)}
              </ul>
            </div>
            <div className="pb-6 lg:col-span-5 lg:py-6 lg:pl-6"><CompassField /></div>
          </div>
        </Container>
      </section>

      <section className="bg-white py-16 sm:py-24">
        <Container>
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4"><p className="font-heading text-sm font-bold uppercase tracking-[0.14em] text-accent-strong">Waarom WebhostingKompas</p></div>
            <div className="lg:col-span-8">
              <h2 className="max-w-4xl text-balance font-heading text-[clamp(2rem,4vw,3.65rem)] font-medium leading-[1.14] tracking-[-0.045em] text-primary">Je hoeft geen hostingexpert te worden. Je wilt vooral weten <span className="text-accent-strong">wat past</span>, wat het kost en waar je op moet letten.</h2>
              <p className="mt-7 max-w-2xl text-lg leading-8 text-muted">Daarom vertalen we technische mogelijkheden naar praktische gevolgen. Zonder kunstmatige scores, loze superlatieven of een vergelijking die vooral op één uitkomst stuurt.</p>
            </div>
          </div>
        </Container>
      </section>

      <section className="py-16 sm:py-24">
        <Container>
          <SectionHeading label="Van vraag naar keuze" title="Begin bij het onderwerp dat voor jou speelt." description="Iedere route geeft je concrete uitleg en een logische volgende stap. Geen technische kennis vereist." />
          <div className="mt-10 grid gap-x-12 md:grid-cols-2">
            {topics.map((topic) => (
              <Link key={topic.href} href={topic.href} className="group flex min-h-40 items-start justify-between gap-5 border-t border-line-strong py-6 focus-visible:outline-2 focus-visible:outline-accent">
                <div><h3 className="font-heading text-xl font-semibold tracking-[-0.025em] text-primary group-hover:text-accent-strong">{topic.title}</h3><p className="mt-2 max-w-md leading-7 text-muted">{topic.text}</p></div>
                <ArrowRight className="mt-1 size-5 shrink-0 text-primary transition-transform group-hover:translate-x-1 group-hover:text-accent-strong" aria-hidden="true" />
              </Link>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-white py-16 sm:py-24" aria-labelledby="partner-titel">
        <Container>
          <div className="mb-8 grid gap-5 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8"><SectionHeading label="Uitgelichte partner" title="Cloud86, met context in plaats van een kortingsclaim." description="Wij gebruiken Cloud86 bij verschillende websiteprojecten. Lees onze ervaring en controleer zelf of het aanbod bij jouw website past." /></div>
            <div className="lg:col-span-4 lg:text-right"><ButtonLink href="/cloud86-review/" variant="secondary">Lees de Cloud86 review</ButtonLink></div>
          </div>
          <Cloud86Banner />
          <div className="mt-5 max-w-4xl"><AffiliateDisclosure /></div>
        </Container>
      </section>

      <section className="py-16 sm:py-24">
        <Container>
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5"><SectionHeading label="Hosting vanuit de praktijk" title="Advies vanuit het bouwen en beheren van websites." /></div>
            <div className="lg:col-span-6 lg:col-start-7">
              <p className="text-xl leading-9 text-ink">WebhostingKompas is verbonden met WebBoost Partner. Daar worden professionele websites ontwikkeld en beheerd voor ondernemers. Meerdere klantwebsites zijn ondergebracht bij Cloud86.</p>
              <p className="mt-5 leading-7 text-muted">Die praktijk helpt om te kijken naar meer dan een specificatielijst. Hoe werkt hosting samen met ontwikkeling, optimalisatie en dagelijks beheer? En welke afspraken heb je nodig als er iets misgaat?</p>
              <p className="mt-5 leading-7 text-muted">We delen geen klantnamen, meetresultaten of supportervaringen die niet zijn bevestigd. Praktijkervaring en algemene productinformatie houden we zichtbaar uit elkaar.</p>
              <div className="mt-7 flex flex-wrap gap-5"><ButtonLink href="/hosting-vanuit-de-praktijk/" variant="text">Lees onze praktijkervaring</ButtonLink><ButtonLink href={siteConfig.ownerUrl} variant="text">Bekijk WebBoost Partner</ButtonLink></div>
            </div>
          </div>
        </Container>
      </section>

      <section className="bg-blue-soft py-16 sm:py-24">
        <Container>
          <SectionHeading title="Goede hosting is een combinatie van vier afwegingen." description="Een laag maandbedrag kan aantrekkelijk zijn. De waarde wordt pas duidelijk als je de techniek en service erbij legt." />
          <div className="mt-10 grid border-y border-line-strong md:grid-cols-2 lg:grid-cols-4">
            {[
              { icon: Gauge, title: "Prestaties", text: "Serverreactie, caching en capaciteit moeten passen bij de verzoeken die jouw website verwerkt." },
              { icon: ShieldCheck, title: "Continuïteit", text: "Back-ups, updates en monitoring helpen je om problemen te voorkomen en te herstellen." },
              { icon: LifeBuoy, title: "Ondersteuning", text: "Goede support begint bij duidelijke grenzen, bereikbaarheid en technische kennis." },
              { icon: WalletCards, title: "Totale kosten", text: "Neem verlengtarieven, domein, e-mail en de gekozen looptijd mee in je vergelijking." },
            ].map((item) => (
              <div key={item.title} className="border-b border-line-strong py-7 md:border-r md:p-7 md:last:border-r-0 lg:border-b-0">
                <item.icon className="size-6 text-accent-strong" aria-hidden="true" />
                <h3 className="mt-5 font-heading text-xl font-semibold text-primary">{item.title}</h3>
                <p className="mt-3 leading-7 text-muted">{item.text}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-white py-16 sm:py-24">
        <Container>
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between"><SectionHeading label="Uit de kennisbank" title="Direct antwoord op praktische vragen." /><ButtonLink href="/kennisbank/" variant="secondary">Bekijk alle artikelen</ButtonLink></div>
          <div className="mt-8 grid gap-x-12 md:grid-cols-3">{featured.map((article) => <ArticleCard key={article.slug} article={article} />)}</div>
        </Container>
      </section>

      <section className="py-16 sm:py-24">
        <Container>
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4"><SectionHeading label="Veelgestelde vragen" title="Duidelijkheid vooraf." /></div>
            <div className="lg:col-span-8"><Faq items={faqs} /></div>
          </div>
        </Container>
      </section>
      <CallToAction />
    </>
  );
}
