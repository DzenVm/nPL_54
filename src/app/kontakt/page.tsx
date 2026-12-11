import type { Metadata } from "next";
import ContactForm from "@/components/ContactForm";
import PageHero from "@/components/PageHero";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Kontakt i rezerwacja",
  description: "Zarezerwuj automat pachinko lub salę dla grupy. Godziny otwarcia, dane kontaktowe i formularz rezerwacji.",
  alternates: { canonical: "/kontakt" },
};

export default function Page() {
  return (
    <>
      <PageHero
        crumb="Kontakt"
        eyebrow="Kontakt"
        title="Rezerwacja i kontakt"
        lead="Napisz, kiedy chcesz przyjść i na jak długo. Rezerwacja jest bezpłatna, bez przedpłat i zobowiązań."
      />
      <section className="section">
        <div className="container split" style={{ alignItems: "start" }}>
          <div className="card">
            <h2 style={{ fontSize: "1.6rem" }}>Formularz rezerwacji</h2>
            <ContactForm />
          </div>
          <div className="grid">
            <div className="card">
              <h2 style={{ fontSize: "1.4rem" }}>Dane kontaktowe</h2>
              <p>
                E-mail: <a href={`mailto:${site.email}`}>{site.email}</a>
              </p>
              {site.phone && (
                <p>
                  Telefon: <a href={`tel:${site.phone.replace(/\s/g, "")}`}>{site.phone}</a>
                </p>
              )}
              <p>
                {site.address ? (
                  <>
                    Adres: {site.address}, {site.postalCode} {site.city}
                  </>
                ) : (
                  <>Miasto: {site.city}</>
                )}
              </p>
              {site.operatorName && (
                <p className="muted">
                  Operator: {site.operatorName}
                  {site.nip && `, NIP ${site.nip}`}
                </p>
              )}
            </div>
            <div className="card">
              <h2 style={{ fontSize: "1.4rem" }}>Godziny otwarcia</h2>
              <ul className="hours">
                {site.hours.map((h) => (
                  <li key={h.days}>
                    <span>{h.days}</span>
                    <strong>{h.time}</strong>
                  </li>
                ))}
              </ul>
              <p className="muted" style={{ marginTop: 14, marginBottom: 0 }}>
                Wejście na ostatnią sesję najpóźniej 30 minut przed zamknięciem. Po 20:00 wstęp wyłącznie dla osób
                pełnoletnich.
              </p>
            </div>
            <div className="card">
              <h2 style={{ fontSize: "1.4rem" }}>Dostępność</h2>
              <p style={{ marginBottom: 0 }}>
                Wejście i sala główna są bez progów, a toaleta jest przystosowana dla osób z niepełnosprawnościami. Dwa
                automaty mają stanowiska dla wózków. Jeśli chcesz z nich skorzystać, wspomnij o tym w wiadomości.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
