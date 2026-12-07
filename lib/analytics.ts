export type ConsentState = {
  analytics_storage: "granted" | "denied";
  ad_storage: "granted" | "denied";
  ad_user_data: "granted" | "denied";
  ad_personalization: "granted" | "denied";
};

export const CONSENT_KEY = "webhostingkompas-consent";
export const COOKIE_DOMAIN = "webhostingkompas.nl";

/**
 * Push naar de DataLayer in de vorm die GA4/GTM verwacht.
 * We pushen de 'arguments' (wat een array-achtig object is) 
 * in plaats van een gewone array, zodat GTM het correct kan verwerken.
 */
export function gtag(...args: unknown[]) {
  if (typeof window === "undefined") return;
  window.dataLayer = window.dataLayer || [];
  // De officiële Google-methode: push het array-achtige object
  window.dataLayer.push(args as unknown as Object);
}

export function updateConsent(state: Partial<ConsentState>) {
  gtag("consent", "update", state);
}

export function pushEvent(
  event: string,
  params: Record<string, unknown> = {}
) {
  if (typeof window === "undefined") return;
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ event, ...params });
}

export function removeAnalyticsCookies() {
  if (typeof document === "undefined") return;

  const cookieNames = document.cookie
    .split(";")
    .map((cookie) => cookie.trim().split("=")[0])
    .filter((name) => /^(_ga($|_)|_gid$|_gat($|_)|_gac_)/.test(name));

  const hostname = window.location.hostname;

  for (const name of cookieNames) {
    document.cookie = `${name}=; Max-Age=0; path=/; SameSite=Lax`;
    document.cookie = `${name}=; Max-Age=0; path=/; domain=${hostname}; SameSite=Lax`;
    document.cookie = `${name}=; Max-Age=0; path=/; domain=.${COOKIE_DOMAIN}; SameSite=Lax`;
  }
}

export const affiliateConfig = {
  cloud86: {
    name: "Cloud86",
    url: "https://cloud86.io/#a_aid=604b59a63bfce",
    webhostingUrl: "https://cloud86.io/#a_aid=604b59a63bfce",
    disclosure:
      "WebhostingKompas heeft een commerciële samenwerking met Cloud86. Wanneer je via onze link een pakket afsluit, kunnen wij een vergoeding ontvangen. Jij betaalt daardoor niet extra.",
  },
} as const;