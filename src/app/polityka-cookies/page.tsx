import type { Metadata } from "next";
import CookieSettingsLink from "@/components/CookieSettingsLink";
import PageHero from "@/components/PageHero";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Polityka cookies",
  description: "Jakie pliki cookies wykorzystuje strona i jak zarządzać zgodą.",
  alternates: { canonical: "/polityka-cookies" },
};

export default function Page() {
  return (
    <>
      <PageHero crumb="Polityka cookies" eyebrow="Dokumenty" title="Polityka cookies" lead="Obowiązuje od 1 grudnia 2026 r." />
      <section className="section">
        <div className="container prose">
          <h2>Czym są pliki cookies</h2>
          <p>
            Pliki cookies to niewielkie pliki tekstowe zapisywane w twoim urządzeniu przez przeglądarkę. Strona{" "}
            {site.domain} korzysta z nich, aby działać poprawnie oraz, za twoją zgodą, mierzyć ruch i skuteczność reklam.
          </p>

          <h2>Rodzaje cookies</h2>
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Kategoria</th>
                  <th>Cel</th>
                  <th>Podstawa</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Niezbędne</td>
                  <td>Zapamiętanie twojego wyboru dotyczącego cookies, bezpieczeństwo strony</td>
                  <td>Zawsze aktywne</td>
                </tr>
                <tr>
                  <td>Analityczne</td>
                  <td>Anonimowe statystyki odwiedzin (np. Google Analytics)</td>
                  <td>Twoja zgoda</td>
                </tr>
                <tr>
                  <td>Reklamowe</td>
                  <td>Pomiar konwersji i skuteczności reklam (np. Google Ads)</td>
                  <td>Twoja zgoda</td>
                </tr>
              </tbody>
            </table>
          </div>

          <h2>Tryb zgody</h2>
          <p>
            Do czasu wyrażenia zgody narzędzia analityczne i reklamowe działają w trybie ograniczonym (Google Consent Mode
            v2) i nie zapisują plików cookies w twoim urządzeniu.
          </p>

          <h2>Zarządzanie zgodą</h2>
          <p>
            Zgodę możesz zmienić lub wycofać w dowolnym momencie: <CookieSettingsLink />. Możesz też usunąć cookies lub
            zablokować ich zapisywanie w ustawieniach przeglądarki.
          </p>

          <h2>Kontakt</h2>
          <p>
            Pytania dotyczące cookies prosimy kierować na adres <a href={`mailto:${site.email}`}>{site.email}</a>.
          </p>
        </div>
      </section>
    </>
  );
}
