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
  ad_storage: "denied",
  ad_user_data: "denied",
  ad_personalization: "denied",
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
        updateConsent(saved === "accepted" ? GRANTED : DENIED);
      }
    } catch {
      // Zonder leesbare opslag blijft de standaardtoestemming geweigerd.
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
      className="cookie-banner fixed bottom-0 left-0 right-0 z-[9999] border-t border-line-strong bg-surface p-6 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.05)]"
      role="dialog"
      aria-modal="false"
      aria-labelledby="cookie-banner-title"
      aria-describedby="cookie-banner-description"
    >
      <div className="mx-auto flex max-w-7xl flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <div className="max-w-3xl">
          <span className="text-xs font-bold uppercase tracking-[0.1em] text-muted">
            Uw privacy
          </span>

          <h2
            id="cookie-banner-title"
            className="mt-1 font-heading text-xl font-bold text-primary"
          >
            Uw voorkeuren voor cookies
          </h2>

          <p
            id="cookie-banner-description"
            className="mt-2 text-sm leading-relaxed text-foreground"
          >
            WebhostingKompas gebruikt functionele technieken om de website
            goed te laten werken. Met uw toestemming gebruiken we daarnaast
            Google Analytics om het websitegebruik te analyseren en de
            website te verbeteren. We gebruiken uw keuze niet voor
            advertentiepersonalisatie. U kunt uw keuze later aanpassen.
          </p>

          <a
            className="mt-2 inline-block text-sm font-semibold text-accent-strong underline underline-offset-4 hover:text-primary"
            href="/cookiebeleid/"
          >
            Lees ons cookiebeleid
          </a>
        </div>

        <div className="flex w-full shrink-0 flex-col gap-3 md:w-auto md:flex-row">
          <button
            type="button"
            className="inline-flex w-full cursor-pointer items-center justify-center rounded-full bg-primary px-6 py-3 font-heading text-sm font-bold text-white transition-colors hover:bg-secondary md:w-auto"
            onClick={() => saveConsent("accepted")}
          >
            Analytics accepteren
          </button>

          <button
            type="button"
            className="inline-flex w-full cursor-pointer items-center justify-center rounded-full bg-blue-soft px-6 py-3 font-heading text-sm font-bold text-primary transition-colors hover:bg-line md:w-auto"
            onClick={() => saveConsent("functional-only")}
          >
            Alleen functioneel
          </button>
        </div>
      </div>
    </div>
  );
}
