export type ConsentState = {
  analytics_storage: "granted" | "denied";
  ad_storage: "granted" | "denied";
  ad_user_data: "granted" | "denied";
  ad_personalization: "granted" | "denied";
};

export const CONSENT_KEY = "webhostingkompas-consent";
export const COOKIE_DOMAIN = "webhostingkompas.nl";

/**
 * Stuurt een Google Tag / Consent Mode-opdracht naar de dataLayer.
 */
export function gtag(...args: unknown[]): void {
  if (typeof window === "undefined") return;

  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push(args as unknown as Object);
}

/**
 * Werkt de toestemmingsstatus bij.
 */
export function updateConsent(state: Partial<ConsentState>): void {
  gtag("consent", "update", state);
}

/**
 * Stuurt een aangepaste gebeurtenis naar Google Tag Manager.
 */
export function pushEvent(
  event: string,
  params: Record<string, unknown> = {}
): void {
  if (typeof window === "undefined") return;

  window.dataLayer = window.dataLayer || [];

  window.dataLayer.push({
    event,
    ...params,
  });
}

/**
 * Verwijdert bestaande Google Analytics-cookies
 * wanneer Analytics-toestemming wordt ingetrokken.
 */
export function removeAnalyticsCookies(): void {
  if (typeof document === "undefined") return;

  const cookieNames = document.cookie
    .split(";")
    .map((cookie) => cookie.trim().split("=")[0])
    .filter((name) =>
      /^(_ga($|_)|_gid$|_gat($|_)|_gac_)/.test(name)
    );

  const hostname = window.location.hostname;

  for (const name of cookieNames) {
    document.cookie = `${name}=; Max-Age=0; path=/; SameSite=Lax`;
    document.cookie = `${name}=; Max-Age=0; path=/; domain=${hostname}; SameSite=Lax`;
    document.cookie = `${name}=; Max-Age=0; path=/; domain=.${COOKIE_DOMAIN}; SameSite=Lax`;
  }
}
