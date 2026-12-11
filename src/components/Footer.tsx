import Link from "next/link";
import { legalNav, nav, site } from "@/lib/site";
import CookieSettingsLink from "./CookieSettingsLink";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <h3>{site.label}</h3>
            <p className="muted">
              Japońskie pachinko w {site.city === "Warszawa" ? "Warszawie" : site.city} jako zwykła rozrywka: płacisz za
              czas gry, a nie za zakłady.
            </p>
            <p className="disclaimer">
              Nie prowadzimy gier hazardowych. Nie przyjmujemy stawek i nie wypłacamy wygranych pieniężnych ani
              rzeczowych. Kulek nie można wymienić na pieniądze, żetony ani nagrody.
            </p>
          </div>
          <div>
            <h3>Strona</h3>
            <ul>
              {nav.map((n) => (
                <li key={n.href}>
                  <Link href={n.href}>{n.label}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3>Godziny</h3>
            <ul>
              {site.hours.map((h) => (
                <li key={h.days}>
                  <span className="muted">{h.days}</span>
                  <br />
                  {h.time}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3>Kontakt</h3>
            <ul>
              <li>
                <a href={`mailto:${site.email}`}>{site.email}</a>
              </li>
              {site.phone && (
                <li>
                  <a href={`tel:${site.phone.replace(/\s/g, "")}`}>{site.phone}</a>
                </li>
              )}
              {site.address && (
                <li>
                  {site.address}, {site.postalCode} {site.city}
                </li>
              )}
              {legalNav.map((n) => (
                <li key={n.href}>
                  <Link href={n.href}>{n.label}</Link>
                </li>
              ))}
              <li>
                <CookieSettingsLink />
              </li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <span>
            © {year} {site.operatorName || site.label}
            {site.nip && ` · NIP ${site.nip}`}
          </span>
          <span>{site.domain}</span>
        </div>
      </div>
    </footer>
  );
}
