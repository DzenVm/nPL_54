import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import { operatorText } from "@/lib/operator";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Polityka prywatności",
  description: "Informacje o przetwarzaniu danych osobowych zgodnie z RODO.",
  alternates: { canonical: "/polityka-prywatnosci" },
};

export default function Page() {
  return (
    <>
      <PageHero
        crumb="Polityka prywatności"
        eyebrow="Dokumenty"
        title="Polityka prywatności"
        lead="Jak przetwarzamy twoje dane osobowe i jakie masz prawa. Obowiązuje od 1 grudnia 2026 r."
      />
      <section className="section">
        <div className="container prose">
          <h2>1. Administrator danych</h2>
          <p>
            Administratorem danych osobowych jest {operatorText} (dalej: „Administrator”). Kontakt w sprawach danych
            osobowych: <a href={`mailto:${site.email}`}>{site.email}</a>.
          </p>

          <h2>2. Jakie dane przetwarzamy i w jakim celu</h2>
          <ul>
            <li>
              <strong>Rezerwacje i zapytania</strong>: imię, adres e-mail, liczba osób, termin i treść wiadomości. Cel:
              obsługa rezerwacji i odpowiedź na zapytanie. Podstawa: art. 6 ust. 1 lit. b RODO (działania przed zawarciem
              umowy) oraz lit. f (prawnie uzasadniony interes, czyli korespondencja).
            </li>
            <li>
              <strong>Rozliczenia</strong>: dane do faktury, gdy o nią poprosisz. Podstawa: art. 6 ust. 1 lit. c RODO
              (obowiązek prawny wynikający z przepisów podatkowych).
            </li>
            <li>
              <strong>Statystyki i reklama</strong>: dane z plików cookies i podobnych technologii, wyłącznie po wyrażeniu
              zgody. Podstawa: art. 6 ust. 1 lit. a RODO.
            </li>
          </ul>

          <h2>3. Okres przechowywania</h2>
          <p>
            Dane z zapytań i rezerwacji przechowujemy przez 12 miesięcy od ostatniego kontaktu, dane księgowe przez 5 lat
            od końca roku podatkowego, a dane przetwarzane na podstawie zgody do czasu jej wycofania.
          </p>

          <h2>4. Odbiorcy danych</h2>
          <p>
            Dane mogą być przekazywane podmiotom, które świadczą na rzecz Administratora usługi hostingu, poczty
            elektronicznej i księgowości, a po wyrażeniu zgody na cookies także dostawcom narzędzi analitycznych i
            reklamowych (np. Google Ireland Limited). W przypadku przekazania danych poza Europejski Obszar Gospodarczy
            stosujemy standardowe klauzule umowne zatwierdzone przez Komisję Europejską lub inne mechanizmy przewidziane w
            RODO.
          </p>

          <h2>5. Twoje prawa</h2>
          <p>Masz prawo do:</p>
          <ul>
            <li>dostępu do swoich danych i otrzymania ich kopii,</li>
            <li>sprostowania danych,</li>
            <li>usunięcia danych lub ograniczenia przetwarzania,</li>
            <li>przenoszenia danych,</li>
            <li>sprzeciwu wobec przetwarzania opartego na prawnie uzasadnionym interesie,</li>
            <li>wycofania zgody w dowolnym momencie, bez wpływu na zgodność z prawem wcześniejszego przetwarzania,</li>
            <li>wniesienia skargi do Prezesa Urzędu Ochrony Danych Osobowych (ul. Stawki 2, 00-193 Warszawa).</li>
          </ul>

          <h2>6. Dobrowolność</h2>
          <p>
            Podanie danych jest dobrowolne, ale niezbędne do obsługi rezerwacji. Nie podejmujemy decyzji w sposób
            zautomatyzowany ani nie profilujemy użytkowników w sposób wywołujący skutki prawne.
          </p>

          <h2>7. Pliki cookies</h2>
          <p>
            Zasady korzystania z plików cookies opisuje <Link href="/polityka-cookies">polityka cookies</Link>.
          </p>
        </div>
      </section>
    </>
  );
}
