export type ConsentState = {
  analytics_storage: "granted" | "denied";
  ad_storage: "granted" | "denied";
  ad_user_data: "granted" | "denied";
  ad_personalization: "granted" | "denied";
};

export const CONSENT_KEY = "webhostingkompas-consent";
export const COOKIE_DOMAIN = "webhostingkompas.nl";

const GTM_ID = "GTM-PFX2H5HH";
const GTM_SCRIPT_ID = "webhostingkompas-gtm";

type DataLayerWindow = Window & {
  dataLayer?: unknown[];
};

const DENIED: ConsentState = {
  analytics_storage: "denied",
  ad_storage: "denied",
  ad_user_data: "denied",
  ad_personalization: "denied",
};

const GRANTED: ConsentState = {
  analytics_storage: "granted",
  ad_storage: "denied",
  ad_user_data: "denied",
  ad_personalization: "denied",
};

let analyticsConsent: boolean | null = null;
let consentDefaultSet = false;
let gtmLoadStarted = false;

function getDataLayer(): unknown[] {
  const browserWindow = window as DataLayerWindow;

  browserWindow.dataLayer = browserWindow.dataLayer ?? [];

  return browserWindow.dataLayer;
}

/**
 * Stuurt een Google Tag / Consent Mode-opdracht naar de dataLayer.
 * Gebruikt het standaard arguments-object van Google.
 */
export function gtag(...args: unknown[]): void;
export function gtag(): void {
  if (typeof window === "undefined") return;

  // Google gebruikt het arguments-object voor dataLayer-opdrachten.
  // eslint-disable-next-line prefer-rest-params
  getDataLayer().push(arguments);
}

/**
 * Werkt de toestemmingsstatus bij.
 */
export function updateConsent(state: Partial<ConsentState>): void {
  gtag("consent", "update", state);
}

/**
 * Verwijdert nog niet verwerkte affiliate-events uit de dataLayer.
 */
function removeQueuedAffiliateEvents(): void {
  if (typeof window === "undefined") return;

  const dataLayer = getDataLayer();

  for (let index = dataLayer.length - 1; index >= 0; index -= 1) {
    const item = dataLayer[index];

    if (
      typeof item === "object" &&
      item !== null &&
      "event" in item &&
      item.event === "affiliate_click"
    ) {
      dataLayer.splice(index, 1);
    }
  }
}

/**
 * Laadt Google Tag Manager maximaal één keer.
 * Deze functie wordt uitsluitend aangeroepen na Analytics-toestemming.
 */
function loadGoogleTagManager(): void {
  if (typeof window === "undefined" || typeof document === "undefined") {
    return;
  }

  if (gtmLoadStarted || document.getElementById(GTM_SCRIPT_ID)) {
    gtmLoadStarted = true;
    return;
  }

  const dataLayer = getDataLayer();

  dataLayer.push({
    "gtm.start": Date.now(),
    event: "gtm.js",
  });

  const script = document.createElement("script");

  script.id = GTM_SCRIPT_ID;
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtm.js?id=${GTM_ID}`;

  gtmLoadStarted = true;

  script.onerror = () => {
    gtmLoadStarted = false;
    script.remove();
  };

  document.head.appendChild(script);
}

/**
 * Activeert of deactiveert Analytics op basis van de cookiekeuze.
 *
 * De standaardtoestemming wordt maximaal één keer ingesteld.
 * Bij latere wijzigingen wordt uitsluitend consent update gebruikt.
 */
export function setAnalyticsConsent(granted: boolean): void {
  if (typeof window === "undefined") return;

  if (analyticsConsent === granted) {
    if (granted && !gtmLoadStarted) {
      updateConsent(GRANTED);
      loadGoogleTagManager();
    }

    return;
  }

  analyticsConsent = granted;

  if (!granted) {
    removeQueuedAffiliateEvents();

    if (gtmLoadStarted) {
      updateConsent(DENIED);
    }

    removeAnalyticsCookies();

    return;
  }

  if (!consentDefaultSet) {
    gtag("consent", "default", DENIED);
    consentDefaultSet = true;
  }

  updateConsent(GRANTED);
  loadGoogleTagManager();
}

/**
 * Stuurt een aangepaste gebeurtenis naar Google Tag Manager.
 * Events worden uitsluitend verwerkt wanneer Analytics is toegestaan.
 */
export function pushEvent(
  event: string,
  params: Record<string, unknown> = {}
): void {
  if (typeof window === "undefined") return;
  if (analyticsConsent !== true || !gtmLoadStarted) return;

  getDataLayer().push({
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
