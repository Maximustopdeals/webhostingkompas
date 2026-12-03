"use client";

import { useCallback, useEffect, useState } from "react";

const GTM_ID = "GTM-PFX2H5HH";
const CONSENT_KEY = "webhostingkompas-consent";

type ConsentChoice = "accepted" | "functional-only";

declare global {
  interface Window {
    dataLayer: Array<Record<string, unknown> | IArguments>;
    __webhostingKompasGtmLoaded?: boolean;
  }
}

function loadGoogleTagManager() {
  if (typeof window === "undefined" || window.__webhostingKompasGtmLoaded) {
    return;
  }

  window.__webhostingKompasGtmLoaded = true;
  window.dataLayer = window.dataLayer || [];

  // Leg de toestemmingsstatus vast voordat GTM wordt geladen.
  window.dataLayer.push({
    event: "consent_initialization",
    analytics_storage: "granted",
    ad_storage: "denied",
    ad_user_data: "denied",
    ad_personalization: "denied",
  });

  window.dataLayer.push({
    "gtm.start": Date.now(),
    event: "gtm.js",
  });

  const script = document.createElement("script");
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtm.js?id=${GTM_ID}`;

  document.head.appendChild(script);
}

export default function CookieBanner() {
  const [consent, setConsent] = useState<ConsentChoice | null>(null);
  const [isReady, setIsReady] = useState(false);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);

  useEffect(() => {
    try {
      const savedConsent = window.localStorage.getItem(CONSENT_KEY);

      if (savedConsent === "accepted" || savedConsent === "functional-only") {
        setConsent(savedConsent);

        if (savedConsent === "accepted") {
          loadGoogleTagManager();
        }
      }
    } catch {
      // Zonder beschikbare opslag wordt geen toestemming verondersteld.
    }

    setIsReady(true);

    const handleOpenSettings = () => {
      setIsSettingsOpen(true);
    };

    window.addEventListener("open-cookie-settings", handleOpenSettings);

    return () => {
      window.removeEventListener("open-cookie-settings", handleOpenSettings);
    };
  }, []);

  const saveConsent = useCallback((choice: ConsentChoice) => {
    try {
      window.localStorage.setItem(CONSENT_KEY, choice);
    } catch {
      // De keuze blijft tijdens deze sessie bruikbaar als opslag niet beschikbaar is.
    }

    setConsent(choice);
    setIsSettingsOpen(false);

    if (choice === "accepted") {
      loadGoogleTagManager();
      return;
    }

    // Bij intrekken wordt de pagina opnieuw geladen zonder GTM.
    if (window.__webhostingKompasGtmLoaded) {
      window.location.reload();
    }
  }, []);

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

          <h2 id="cookie-banner-title" className="cookie-banner__title">
            Uw voorkeuren voor cookies
          </h2>

          <p
            id="cookie-banner-description"
            className="cookie-banner__description"
          >
            WebhostingKompas gebruikt functionele technieken om de website
            goed te laten werken. Met uw toestemming gebruiken we daarnaast
            Google Analytics om het websitegebruik te analyseren en de
            website te verbeteren. U kunt uw keuze later aanpassen.
          </p>

          <a className="cookie-banner__link" href="/cookiebeleid/">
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
