import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";

import { affiliateConfig } from "@/lib/affiliateConfig";
import { siteConfig } from "@/lib/siteConfig";
import AffiliateLink from "@/components/ui/AffiliateLink";

export function Cloud86Banner() {
  return (
    <aside
      aria-label="Cloud86 webhostingaanbod"
      className="overflow-hidden bg-provider-navy text-white"
    >
      <div className="grid items-center gap-6 px-6 py-7 sm:px-8 lg:grid-cols-[auto_1fr_auto] lg:gap-10 lg:px-10">
        <div>
          <p className="font-heading text-2xl font-bold tracking-[-0.05em]">
            Cloud86
          </p>
          <p className="mt-1 text-xs font-semibold uppercase tracking-[0.12em] text-blue-100">
            Commerciële partner
          </p>
        </div>

        <div className="lg:border-l lg:border-white/20 lg:pl-10">
          <p className="font-heading text-2xl font-semibold tracking-[-0.035em] sm:text-3xl">
            Webhosting vanaf € 1,95 per maand
          </p>

          <p className="mt-2 text-sm leading-6 text-blue-100">
            Dit is de introductieprijs van Start bij een looptijd van 36
            maanden. Exclusief btw. Medium en Power hebben andere tarieven.
          </p>

          <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-sm text-white">
            <span className="inline-flex items-center gap-1.5">
              <Check
                className="size-4 text-accent"
                aria-hidden="true"
              />
              Start, Medium en Power
            </span>

            <span className="inline-flex items-center gap-1.5">
              <Check
                className="size-4 text-accent"
                aria-hidden="true"
              />
              Prijzen gecontroleerd op {siteConfig.reviewedOn}
            </span>
          </div>
        </div>

        <div className="flex flex-col items-start gap-3 lg:items-end">
          <AffiliateLink
            href={affiliateConfig.cloud86.webhostingUrl}
            provider="Cloud86"
            placement="cloud86-banner-cta"
            className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-accent-strong px-6 font-heading text-sm font-bold text-white transition-colors hover:bg-primary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
          >
            Bekijk bij Cloud86
            <ArrowUpRight className="size-4" aria-hidden="true" />
          </AffiliateLink>

          <Link
            href="/cloud86-review/"
            className="inline-flex min-h-9 items-center text-sm text-white underline decoration-white/40 underline-offset-4 hover:decoration-white focus-visible:outline-2 focus-visible:outline-white"
          >
            Lees eerst onze review
          </Link>
        </div>
      </div>
    </aside>
  );
}
