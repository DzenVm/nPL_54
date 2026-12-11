import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Cta from "@/components/Cta";
import PageHero from "@/components/PageHero";

export const metadata: Metadata = {
  title: "Pachinko dla grup – imprezy firmowe, urodziny, wieczory ze znajomymi",
  description:
    "Sala kameralna z ośmioma automatami i tablicą wyników dla 6–16 osób. 65 zł za osobę za 2 godziny, herbata i przekąski w cenie. Integracja bez alkoholu i bez stawek.",
  alternates: { canonical: "/dla-grup" },
};

export default function Page() {
  return (
    <>
      <PageHero
        crumb="Dla grup"
        eyebrow="Wydarzenia"
        title="Wieczór pachinko dla twojej grupy"
        lead="Integracja zespołu, urodziny, wieczór kawalerski bez alkoholu albo po prostu spotkanie ze znajomymi. Przygotujemy salę, automaty i turniej na tablicy wyników. Wy się tylko bawicie."
      />
      <section className="section">
        <div className="container split">
          <div>
            <h2>Co dostajecie</h2>
            <ul>
              <li>Salę kameralną na wyłączność na 2 godziny</li>
              <li>Osiem automatów i kulki bez limitu</li>
              <li>Prowadzącego, który wprowadzi grupę w zasady gry</li>
              <li>Turniej drużynowy na tablicy wyników (dla zabawy, bez nagród)</li>
              <li>Herbatę japońską bez limitu i przekąski</li>
              <li>Możliwość przedłużenia o kolejną godzinę</li>
            </ul>
            <p className="price" style={{ fontSize: "2.2rem", marginTop: 20 }}>
              65 zł <small>za osobę · 2 godziny · grupy 6–16 osób</small>
            </p>
          </div>
          <figure className="figure">
            <Image src="/img/group-viz.webp" alt="Sala kameralna z automatami pachinko" width={1600} height={1000} sizes="(max-width: 860px) 100vw, 50vw" />
            <figcaption className="image-disclosure">Wizualizacja AI</figcaption>
          </figure>
        </div>
      </section>

      <section className="section alt">
        <div className="container">
          <h2>Najpopularniejsze formaty</h2>
          <div className="grid grid-3" style={{ marginTop: 30 }}>
            <div className="card">
              <h3>Integracja firmowa</h3>
              <p>
                Drużyny po 3–4 osoby, rotacja automatów co 15 minut i finał na tablicy wyników. Wystawiamy fakturę VAT.
                Możliwy termin w dni powszednie od 12:00, przed otwarciem dla gości indywidualnych.
              </p>
            </div>
            <div className="card">
              <h3>Urodziny dorosłych</h3>
              <p>
                Wieczór w sali kameralnej z herbaciarnią na wyłączność. Możecie przynieść własny tort, a my dostarczymy
                talerzyki i świeczki.
              </p>
            </div>
            <div className="card">
              <h3>Wieczór ze znajomymi</h3>
              <p>
                Bez scenariusza i turnieju, po prostu sala dla was. Dobra opcja dla grup, które chcą spokojnie pograć i
                porozmawiać.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h2>Jak zarezerwować</h2>
          <ol className="steps" style={{ marginTop: 20 }}>
            <li>
              <h3>Napisz do nas</h3>
              <p>Podaj termin, liczbę osób i format. Najlepiej co najmniej 3 dni wcześniej.</p>
            </li>
            <li>
              <h3>Potwierdzenie</h3>
              <p>W ciągu jednego dnia roboczego potwierdzamy dostępność i przesyłamy podsumowanie kosztów.</p>
            </li>
            <li>
              <h3>Płatność na miejscu lub przelewem</h3>
              <p>Nie pobieramy zaliczki. Firmy mogą zapłacić przelewem po wydarzeniu na podstawie faktury.</p>
            </li>
            <li>
              <h3>Zmiany i odwołanie</h3>
              <p>Liczbę osób możesz zmienić do 24 godzin przed wydarzeniem. Odwołanie jest bezpłatne.</p>
            </li>
          </ol>
          <p className="muted" style={{ marginTop: 24 }}>
            W sali kameralnej mogą przebywać osoby od 10 lat pod opieką dorosłych, a wieczorem, po 20:00, wyłącznie osoby
            pełnoletnie. Podczas wydarzeń nie podajemy alkoholu. Szczegóły w <Link href="/regulamin">regulaminie</Link>.
          </p>
        </div>
      </section>
      <Cta title="Zaplanujmy wasz wieczór" text="Napisz, ile was będzie i kiedy chcecie przyjść. Resztę przygotujemy." />
    </>
  );
}
