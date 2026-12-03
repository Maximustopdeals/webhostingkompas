"use client";

import { useCallback, useEffect, useState } from "react";
import {
  CONSENT_KEY,
  removeAnalyticsCookies,
  updateConsent,
  type ConsentState,
} from "@/lib/analytics";

type ConsentChoice = "accepted" | "functional-only";

const GRANTED: ConsentState = {
  analytics_storage: "granted",
  ad_storage: "granted",
  ad_user_data: "granted",
  ad_personalization: "granted",
};

const DENIED: ConsentState = {
  analytics_storage: "denied",
  ad_storage: "denied",
  ad_user_data: "denied",
  ad_personalization: "denied",
};

export default function CookieBanner() {
  const [consent, setConsent] = useState<ConsentChoice | null>(null);
  const [isReady, setIsReady] = useState(false);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(CONSENT_KEY);

      if (saved === "accepted" || saved === "functional-only") {
        setConsent(saved);
        // Herstel de consent-status bij een volgend bezoek, zodat
        // GTM niet voor altijd op de 'denied' defaults blijft staan.
        updateConsent(saved === "accepted" ? GRANTED : DENIED);
      }
    } catch {
      // Geen leesbare opslag — defaults blijven 'denied'.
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
        updateConsent(GRANTED);
        return;
      }

      // Intrekken: eerst status naar 'denied', dan GA-cookies wissen.
      updateConsent(DENIED);
      if (consent === "accepted") {
        removeAnalyticsCookies();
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
          <span className="cookie-banner__eyebrow">Uw privacy</span>

          <h2 id="cookie-banner-title" className="cookie-banner__title">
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
