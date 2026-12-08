import { affiliateConfig } from "@/lib/affiliateConfig";
import { siteConfig } from "@/lib/siteConfig";
import AffiliateLink from "@/components/ui/AffiliateLink";

const packages = [
  {
    name: "Start",
    long: "€ 1,95 p/m",
    longTotal: "€ 70,20 voor 36 maanden",
    year: "€ 2,95 p/m",
    yearTotal: "€ 35,40 voor 12 maanden",
    regular: "€ 3,95 p/m",
  },
  {
    name: "Medium",
    long: "€ 2,95 p/m",
    longTotal: "€ 106,20 voor 36 maanden",
    year: "€ 3,95 p/m",
    yearTotal: "€ 47,40 voor 12 maanden",
    regular: "€ 7,95 p/m",
  },
  {
    name: "Power",
    long: "€ 5,95 p/m",
    longTotal: "€ 214,20 voor 36 maanden",
    year: "€ 7,95 p/m",
    yearTotal: "€ 95,40 voor 12 maanden",
    regular: "€ 15,95 p/m",
  },
];

export function PricingTable() {
  return (
    <div>
      <div
        role="region"
        aria-label="Cloud86 pakketprijzen, horizontaal scrollbaar op kleine schermen"
        tabIndex={0}
        className="overflow-x-auto border-y border-line-strong bg-white focus-visible:outline-2 focus-visible:outline-accent"
      >
        <table className="w-full min-w-[720px] border-collapse text-left">
          <caption className="p-5 text-left text-sm text-muted">
            Prijzen gecontroleerd op {siteConfig.reviewedOn}. Alle bedragen
            zijn exclusief btw.
          </caption>

          <thead>
            <tr className="border-y border-line bg-blue-soft font-heading text-sm text-primary">
              <th scope="col" className="px-5 py-4">
                Pakket
              </th>
              <th scope="col" className="px-5 py-4">
                Introductieprijs bij 36 maanden
              </th>
              <th scope="col" className="px-5 py-4">
                Introductieprijs bij 12 maanden
              </th>
              <th scope="col" className="px-5 py-4">
                Regulier tarief daarna
              </th>
            </tr>
          </thead>

          <tbody>
            {packages.map((item) => (
              <tr
                key={item.name}
                className="border-b border-line last:border-0"
              >
                <th
                  scope="row"
                  className="px-5 py-5 font-heading text-lg font-bold text-primary"
                >
                  {item.name}
                </th>

                <td className="px-5 py-5">
                  <strong className="text-ink">{item.long}</strong>
                  <span className="mt-1 block text-sm text-muted">
                    {item.longTotal}
                  </span>
                </td>

                <td className="px-5 py-5">
                  <strong className="text-ink">{item.year}</strong>
                  <span className="mt-1 block text-sm text-muted">
                    {item.yearTotal}
                  </span>
                </td>

                <td className="px-5 py-5 font-semibold text-ink">
                  {item.regular}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="mt-4 max-w-3xl space-y-3 text-sm leading-6 text-muted">
        <p>
          De introductieprijs geldt uitsluitend voor de gekozen eerste
          contractperiode. De totale kosten voor die periode staan bij ieder
          pakket vermeld. Zo kunt u de verschillende looptijden eerlijk
          vergelijken.
        </p>

        <p>
          Na de eerste contractperiode gelden de hierboven vermelde reguliere
          maandtarieven. Cloud86 vermeldt dat de pakketten daarna maandelijks
          opzegbaar zijn. Controleer vóór uw bestelling altijd de actuele
          prijzen, voorwaarden en eventuele uitzonderingen bij de provider.
        </p>

        <p>
          <AffiliateLink
            href={affiliateConfig.cloud86.webhostingUrl}
            provider="Cloud86"
            placement="pricing-table-text"
            className="font-semibold text-primary underline underline-offset-3 focus-visible:outline-2 focus-visible:outline-accent"
          >
            Bekijk de actuele pakketten en voorwaarden bij Cloud86
          </AffiliateLink>
          .
        </p>
      </div>
    </div>
  );
}
