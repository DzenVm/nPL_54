"use client";

export default function CookieSettingsLink() {
  return (
    <button className="link-btn" onClick={() => window.dispatchEvent(new Event("open-cookie-settings"))}>
      Ustawienia cookies
    </button>
  );
}
