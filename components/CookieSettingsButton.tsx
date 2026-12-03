"use client";

export function CookieSettingsButton() {
  function openSettings() {
    window.dispatchEvent(new Event("open-cookie-settings"));
  }

  return (
    <button
      type="button"
      onClick={openSettings}
      className="cookie-settings-button"
    >
      Cookievoorkeuren aanpassen
    </button>
  );
}
