"use client";

import { useCallback, useEffect, useState } from "react";

const GTM_ID = "GTM-PFX2H5HH";
const CONSENT_KEY = "webhostingkompas-consent";
const COOKIE_DOMAIN = "webhostingkompas.nl";

type ConsentChoice = "accepted" | "functional-only";

declare global {
  interface Window {
    dataLayer: Array<Record<string, unknown> | IArguments>;
    gtag?: (...args: unknown[]) => void;
    __webhostingKompasGtmLoaded?: boolean;
  }
}

function loadGoogleTagManager() {
  if (
    typeof window === "undefined" ||
    window.__webhostingKompasGtmLoaded
  ) {
    return;
  }

  window.__webhostingKompasGtmLoaded = true;
  window.dataLayer = window.dataLayer || [];

  // Google Consent Mode: standaard staan optionele categorieën uit.
  window.gtag = function (...args: unknown[]) {
    window.dataLayer.push(arguments);
  };

  window.gtag("consent", "default", {
    analytics_storage: "denied",
    ad_storage: "denied",
    ad_user_data: "denied",
    ad_personalization: "denied",
    functionality_storage: "granted",
    security_storage: "granted",
  });

  // Analytics wordt pas toegestaan na de expliciete keuze.
  window.gtag("consent", "update", {
    analytics_storage: "granted",
    ad_storage: "denied",
    ad_user_data: "denied",
    ad_personalization: "denied",
  });

  // Start Google Tag Manager.
  window.dataLayer.push({
    "gtm.start": Date.now(),
    event: "gtm.js",
  });

  const script = document.createElement("script");
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtm.js?id=${GTM_ID}`;

  document.head.appendChild(script);
}

function removeAnalyticsCookies() {
  if (typeof document === "undefined") {
    return;
  }

  const cookieNames = document.cookie
    .split(";")
    .map((cookie) => cookie.trim().split("=")[0])
    .filter((name) =>
      /^(_ga($|_)|_gid$|_gat($|_)|_gac_)/.test(name)
    );

  const hostname = window.location.hostname;

  for (const name of cookieNames) {
    // Verwijder host-only cookies.
    document.cookie = `${name}=; Max-Age=0; path=/; SameSite=Lax`;

    // Verwijder cookies op het huidige domein.
    document.cookie = `${name}=; Max-Age=0; path=/; domain=${hostname}; SameSite=Lax`;

    // Verwijder cookies op het hoofddomein en subdomeinen.
    document.cookie = `${name}=; Max-Age=0; path=/; domain=.${COOKIE_DOMAIN}; SameSite=Lax`;
  }
}

export default function CookieBanner() {
  const [consent, setConsent] = useState<ConsentChoice | null>(null);
  const [isReady, setIsReady] = useState(false);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);

  useEffect(() => {
    try {
      const savedConsent = window.localStorage.getItem(CONSENT_KEY);

      if (
        savedConsent === "accepted" ||
        savedConsent === "functional-only"
      ) {
        setConsent(savedConsent);

        if (savedConsent === "accepted") {
          loadGoogleTagManager();
        }
      }
    } catch {
      // Zonder leesbare opslag wordt geen eerdere toestemming aangenomen.
    }

    setIsReady(true);

    function handleOpenSettings() {
      setIsSettingsOpen(true);
    }

    window.addEventListener("open-cookie-settings", handleOpenSettings);

    return () => {
      window.removeEventListener(
        "open-cookie-settings",
        handleOpenSettings
      );
    };
  }, []);

  const saveConsent = useCallback(
    (choice: ConsentChoice) => {
      try {
        window.localStorage.setItem(CONSENT_KEY, choice);
      } catch {
        // De keuze geldt in ieder geval voor de huidige sessie.
      }

      setConsent(choice);
      setIsSettingsOpen(false);

      if (choice === "accepted") {
        loadGoogleTagManager();
        return;
      }

      // Bij intrekken: verwijder toegankelijke GA-cookies.
      if (consent === "accepted") {
        removeAnalyticsCookies();

        // De herladen pagina start zonder GTM.
        window.location.reload();
      }
    },
    [consent]
  );

  if (!isReady) {
    return null;
  }

  const showBanner = consent === null || isSettingsOpen;

  if (!showBanner) {
    return null;
  }

  return (
    <div
      className="cookie-banner"
      role="dialog"
      aria-modal="false"
      aria-labelledby="cookie-banner-title"
      aria-describedby="cookie-banner-description"
    >
      <div className="cookie-banner__content">
        <div className="cookie-banner__text">
          <span className="cookie-banner__eyebrow">
            Uw privacy
          </span>

          <h2
            id="cookie-banner-title"
            className="cookie-banner__title"
          >
            Uw voorkeuren voor cookies
          </h2>

          <p
            id="cookie-banner-description"
            className="cookie-banner__description"
          >
            WebhostingKompas gebruikt functionele technieken om de
            website goed te laten werken. Met uw toestemming gebruiken
            we daarnaast Google Analytics om het websitegebruik te
            analyseren en de website te verbeteren. U kunt uw keuze
            later aanpassen.
          </p>

          <a
            className="cookie-banner__link"
            href="/cookiebeleid/"
          >
            Lees ons cookiebeleid
          </a>
        </div>

        <div className="cookie-banner__actions">
          <button
            type="button"
            className="cookie-banner__button cookie-banner__button--accept"
            onClick={() => saveConsent("accepted")}
          >
            Alles accepteren
          </button>

          <button
            type="button"
            className="cookie-banner__button cookie-banner__button--reject"
            onClick={() => saveConsent("functional-only")}
          >
            Alleen functioneel
          </button>
        </div>
      </div>
    </div>
  );
}
