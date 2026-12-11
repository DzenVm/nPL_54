import type { Metadata } from "next";
import Link from "next/link";
import Cta from "@/components/Cta";
import PageHero from "@/components/PageHero";
import { prices } from "@/lib/site";

export const metadata: Metadata = {
  title: "Cennik – sesje od 24 zł, kulki bez limitu w cenie",
  description:
    "Pełny cennik sali pachinko w Warszawie: sesja 30 min 24 zł, 60 min 39 zł, wieczór bez limitu 69 zł, karnet 5 × 60 min 169 zł. Bez stawek i ukrytych opłat.",
  alternates: { canonical: "/cennik" },
};

export default function Page() {
  return (
    <>
      <PageHero
        crumb="Cennik"
        eyebrow="Cennik"
        title="Ile kosztuje gra? Dokładnie tyle, ile widzisz poniżej"
        lead="Płacisz za czas przy automacie. Kulki, pomoc obsługi i zmiana automatu w trakcie sesji są w cenie. Nie sprzedajemy żetonów i nie pobieramy opłat w trakcie gry."
      />
      <section className="section">
        <div className="container">
          <div className="grid grid-4">
            {prices.map((p) => (
              <div key={p.name} className={`card price-card${"featured" in p && p.featured ? " featured" : ""}`}>
                {"featured" in p && p.featured && <span className="tag">Najczęściej wybierane</span>}
                <h2 style={{ fontSize: "1.3rem" }}>{p.name}</h2>
                <div className="price">
                  {p.price} <small>{p.unit}</small>
                </div>
                <p className="muted" style={{ fontSize: "0.95rem" }}>
                  {p.note}
                </p>
                <ul>
                  {p.items.map((i) => (
                    <li key={i}>{i}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section alt">
        <div className="container">
          <h2>Opcje dodatkowe i zniżki</h2>
          <p className="lead">Dodatki są dobrowolne. Gra przy automacie nigdy nie wymaga żadnej dopłaty.</p>
          <div className="table-wrap" style={{ marginTop: 30 }}>
            <table>
              <thead>
                <tr>
                  <th>Pozycja</th>
                  <th>Cena</th>
                  <th>Uwagi</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Przedłużenie sesji o 30 minut</td>
                  <td>19 zł</td>
                  <td>Na miejscu, jeśli automat jest wolny</td>
                </tr>
                <tr>
                  <td>Dzbanek herbaty japońskiej (do sesji 30 min)</td>
                  <td>14 zł</td>
                  <td>Sencha, genmaicha lub hojicha. Przy sesji 60 min i dłuższej w cenie</td>
                </tr>
                <tr>
                  <td>Sala kameralna dla grupy (2 godziny)</td>
                  <td>65 zł / osoba</td>
                  <td>Od 6 do 16 osób, herbata i przekąski w cenie</td>
                </tr>
                <tr>
                  <td>Zniżka studencka i dla seniorów 65+</td>
                  <td>−20%</td>
                  <td>Poniedziałek–czwartek do 18:00, za okazaniem legitymacji</td>
                </tr>
                <tr>
                  <td>Karta podarunkowa</td>
                  <td>dowolna kwota od 39 zł</td>
                  <td>Ważna 12 miesięcy, wymienna wyłącznie na sesje i dodatki</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container grid grid-2">
          <div className="card">
            <h2 style={{ fontSize: "1.5rem" }}>Co jest wliczone w każdą sesję</h2>
            <ul>
              <li>Automat do wyłącznej dyspozycji na wybrany czas</li>
              <li>Kulki bez limitu, a koszyk uzupełnia obsługa</li>
              <li>Zmiana automatu w trakcie sesji, jeśli są wolne miejsca</li>
              <li>Wprowadzenie do gry przy pierwszej wizycie</li>
              <li>Szatnia i woda</li>
            </ul>
          </div>
          <div className="card">
            <h2 style={{ fontSize: "1.5rem" }}>Czego u nas nie ma</h2>
            <ul>
              <li>Stawek, zakładów i wrzutników na monety</li>
              <li>Wygranych pieniężnych i nagród rzeczowych</li>
              <li>Wymiany kulek na żetony, bony czy pieniądze</li>
              <li>Opłat ukrytych w trakcie gry</li>
              <li>Programów lojalnościowych nagradzających za wynik</li>
            </ul>
          </div>
        </div>
        <div className="container">
          <p className="muted" style={{ marginTop: 30 }}>
            Wszystkie ceny są cenami brutto w złotych polskich i zawierają podatek VAT. Czas sesji liczony jest od momentu
            zajęcia automatu. Zasady rezerwacji i rezygnacji opisuje <Link href="/regulamin">regulamin</Link>.
          </p>
        </div>
      </section>
      <Cta title="Wybierz sesję i przyjdź zagrać" />
    </>
  );
}
