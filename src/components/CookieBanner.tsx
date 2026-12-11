"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

type Consent = { analytics: boolean; ads: boolean };
const KEY = "cookie-consent-v1";

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

function apply(c: Consent) {
  window.gtag?.("consent", "update", {
    analytics_storage: c.analytics ? "granted" : "denied",
    ad_storage: c.ads ? "granted" : "denied",
    ad_user_data: c.ads ? "granted" : "denied",
    ad_personalization: c.ads ? "granted" : "denied",
  });
}

export default function CookieBanner() {
  const [visible, setVisible] = useState(false);
  const [details, setDetails] = useState(false);
  const [prefs, setPrefs] = useState<Consent>({ analytics: false, ads: false });

  useEffect(() => {
    const raw = localStorage.getItem(KEY);
    if (raw) {
      try {
        const c = JSON.parse(raw) as Consent;
        setPrefs(c);
        apply(c);
      } catch {
        setVisible(true);
      }
    } else {
      setVisible(true);
    }
    const open = () => {
      setDetails(true);
      setVisible(true);
    };
    window.addEventListener("open-cookie-settings", open);
    return () => window.removeEventListener("open-cookie-settings", open);
  }, []);

  const save = (c: Consent) => {
    localStorage.setItem(KEY, JSON.stringify(c));
    setPrefs(c);
    apply(c);
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div className="cookie" role="dialog" aria-live="polite" aria-label="Zgoda na pliki cookies">
      <strong>Pliki cookies</strong>
      <p>
        Używamy niezbędnych plików cookies, aby strona działała poprawnie. Za twoją zgodą możemy też używać cookies
        analitycznych i reklamowych, żeby mierzyć ruch i skuteczność naszych reklam. Zgodę możesz w każdej chwili
        zmienić. Szczegóły: <Link href="/polityka-cookies">polityka cookies</Link>.
      </p>
      {details && (
        <div className="cookie-prefs">
          <label>
            <input type="checkbox" checked disabled /> Niezbędne (zawsze aktywne)
          </label>
          <label>
            <input
              type="checkbox"
              checked={prefs.analytics}
              onChange={(e) => setPrefs({ ...prefs, analytics: e.target.checked })}
            />{" "}
            Analityczne
          </label>
          <label>
            <input type="checkbox" checked={prefs.ads} onChange={(e) => setPrefs({ ...prefs, ads: e.target.checked })} />{" "}
            Reklamowe
          </label>
        </div>
      )}
      <div className="btn-row">
        <button className="btn btn-primary" onClick={() => save({ analytics: true, ads: true })}>
          Akceptuję wszystkie
        </button>
        <button className="btn btn-ghost" onClick={() => save({ analytics: false, ads: false })}>
          Tylko niezbędne
        </button>
        {details ? (
          <button className="btn btn-ghost" onClick={() => save(prefs)}>
            Zapisz wybór
          </button>
        ) : (
          <button className="btn btn-ghost" onClick={() => setDetails(true)}>
            Ustawienia
          </button>
        )}
      </div>
    </div>
  );
}
