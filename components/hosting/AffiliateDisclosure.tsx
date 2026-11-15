import Link from "next/link";
import { Info } from "lucide-react";

export function AffiliateDisclosure({ dark = false }: { dark?: boolean }) {
  return (
    <div className={dark ? "flex gap-3 text-sm leading-6 text-blue-100" : "flex gap-3 text-sm leading-6 text-muted"}>
      <Info className="mt-1 size-4 shrink-0 text-accent" aria-hidden="true" />
      <p>
        <strong className={dark ? "text-white" : "text-ink"}>Transparantie:</strong> WebhostingKompas kan een vergoeding ontvangen als je via onze Cloud86-link een pakket afsluit. Dit kost je niets extra. Een vergoeding bepaalt niet onze redactionele conclusie.{" "}
        <Link href="/affiliatebeleid/" className={dark ? "text-white underline underline-offset-3 focus-visible:outline-2 focus-visible:outline-accent" : "text-primary underline underline-offset-3 focus-visible:outline-2 focus-visible:outline-accent"}>Lees ons affiliatebeleid</Link>.
      </p>
    </div>
  );
}
