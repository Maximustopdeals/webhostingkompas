import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Logo } from "@/components/ui/Logo";
import { siteConfig } from "@/lib/siteConfig";

const footerGroups = [
  {
    title: "Hostingadvies",
    links: [
      ["Webhosting", "/webhosting/"],
      ["Hosting vergelijken", "/hosting-vergelijken/"],
      ["WordPress-hosting", "/wordpress-hosting/"],
      ["Hosting voor ondernemers", "/hosting-voor-ondernemers/"],
    ],
  },
  {
    title: "Cloud86",
    links: [
      ["Cloud86 review", "/cloud86-review/"],
      ["Cloud86 webhosting", "/cloud86-webhosting/"],
      ["Hosting vanuit de praktijk", "/hosting-vanuit-de-praktijk/"],
      ["Affiliatebeleid", "/affiliatebeleid/"],
    ],
  },
  {
    title: "WebhostingKompas",
    links: [
      ["Kennisbank", "/kennisbank/"],
      ["Over ons", "/over-ons/"],
      ["Contact", "/contact/"],
      ["Privacyverklaring", "/privacyverklaring/"],
      ["Cookiebeleid", "/cookiebeleid/"],
      ["Disclaimer", "/disclaimer/"],
    ],
  },
] as const;

export function Footer() {
  return (
    <footer className="bg-primary text-white">
      <Container className="py-14 sm:py-20">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Logo light />
            <p className="mt-5 max-w-sm text-lg leading-8 text-blue-100">De weg naar de juiste webhosting. Praktische kennis voor een keuze die past bij jouw website.</p>
            <a href={siteConfig.ownerUrl} target="_blank" rel="noopener noreferrer" className="mt-7 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-white underline decoration-white/30 underline-offset-4 hover:decoration-accent focus-visible:outline-2 focus-visible:outline-accent">Een initiatief van WebBoost Partner<ArrowUpRight className="size-4" aria-hidden="true" /></a>
          </div>
          <div className="grid gap-10 sm:grid-cols-3 lg:col-span-8">
            {footerGroups.map((group) => (
              <div key={group.title}>
                <h2 className="font-heading text-sm font-bold uppercase tracking-[0.12em] text-blue-100">{group.title}</h2>
                <ul className="mt-5 space-y-1">
                  {group.links.map(([name, href]) => (
                    <li key={href}><Link href={href} className="inline-flex min-h-9 items-center text-sm text-white/85 hover:text-white hover:underline focus-visible:outline-2 focus-visible:outline-accent">{name}</Link></li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
        <div className="mt-14 flex flex-col gap-3 border-t border-white/20 pt-6 text-sm text-blue-100 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} WebhostingKompas. Alle rechten voorbehouden.</p>
          <p>Onafhankelijk in uitleg. Transparant over samenwerkingen.</p>
        </div>
      </Container>
    </footer>
  );
}
