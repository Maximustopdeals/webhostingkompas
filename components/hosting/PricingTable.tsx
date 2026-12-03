import { affiliateConfig } from "@/lib/affiliateConfig";
import { siteConfig } from "@/lib/siteConfig";
import AffiliateLink from "@/components/ui/AffiliateLink"; // <-- NIEUWE IMPORT

const packages = [
  { name: "Start", long: "€ 1,95 p/m", longTotal: "€ 70,20 voor 36 maanden", year: "€ 2,95 p/m", yearTotal: "€ 35,40 voor 12 maanden", regular: "€ 3,75 p/m" },
  { name: "Medium", long: "€ 2,95 p/m", longTotal: "€ 106,20 voor 36 maanden", year: "€ 3,95 p/m", yearTotal: "€ 47,40 voor 12 maanden", regular: "€ 7,45 p/m" },
  { name: "Power", long: "€ 5,95 p/m", longTotal: "€ 214,20 voor 36 maanden", year: "€ 7,95 p/m", yearTotal: "€ 95,40 voor 12 maanden", regular: "€ 14,95 p/m" },
];

export function PricingTable() {
  return (
    <div>
      <div role="region" aria-label="Cloud86 pakketprijzen, horizontaal scrollbaar op kleine schermen" tabIndex={0} className="overflow-x-auto border-y border-line-strong bg-white focus-visible:outline-2 focus-visible:outline-accent">
        <table className="w-full min-w-[720px] border-collapse text-left">
          <caption className="p-5 text-left text-sm text-muted">Gecontroleerd op {siteConfig.reviewedOn}. Alle bedragen exclusief btw.</caption>
          <thead>
            <tr className="border-y border-line bg-blue-soft font-heading text-sm text-primary">
              <th scope="col" className="px-5 py-4">Pakket</th>
              <th scope="col" className="px-5 py-4">Introductie bij 36 mnd</th>
              <th scope="col" className="px-5 py-4">Introductie bij 12 mnd</th>
              <th scope="col" className="px-5 py-4">Regulier tarief</th>
            </tr>
          </thead>
          <tbody>
            {packages.map((item) => (
              <tr key={item.name} className="border-b border-line last:border-0">
                <th scope="row" className="px-5 py-5 font-heading text-lg font-bold text-primary">{item.name}</th>
                <td className="px-5 py-5"><strong className="text-ink">{item.long}</strong><span className="mt-1 block text-sm text-muted">{item.longTotal}</span></td>
                <td className="px-5 py-5"><strong className="text-ink">{item.year}</strong><span className="mt-1 block text-sm text-muted">{item.yearTotal}</span></td>
                <td className="px-5 py-5 text-ink">{item.regular}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-4 max-w-3xl text-sm leading-6 text-muted">
        De introductieprijs geldt voor de eerste looptijd. Cloud86 vermeldt dat pakketten daarna maandelijks opzegbaar zijn. Controleer voor je bestelling altijd de actuele prijzen en voorwaarden op de{" "}
        
        {/* AANGEPAST: AffiliateLink met tracking */}
        <AffiliateLink 
          href={affiliateConfig.cloud86.webhostingUrl} 
          provider="Cloud86"
          placement="pricing-table-text"
          className="font-semibold text-primary underline underline-offset-3 focus-visible:outline-2 focus-visible:outline-accent"
        >
          officiële Cloud86-pagina
        </AffiliateLink>
        .
      </p>
    </div>
  );
}
