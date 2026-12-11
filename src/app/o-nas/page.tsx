import type { Metadata } from "next";
import Image from "next/image";
import Cta from "@/components/Cta";
import PageHero from "@/components/PageHero";

export const metadata: Metadata = {
  title: "O nas – dlaczego pachinko bez pieniędzy",
  description:
    "Skąd pomysł na salę pachinko w formule czystej rozrywki, jak dbamy o automaty i dlaczego u nas nie ma stawek ani wygranych.",
  alternates: { canonical: "/o-nas" },
};

export default function Page() {
  return (
    <>
      <PageHero
        crumb="O nas"
        eyebrow="O nas"
        title="Kochamy mechanikę pachinko, nie hazard"
        lead="Jesteśmy małym zespołem pasjonatów japońskiej kultury i starych automatów. Zbudowaliśmy miejsce, w którym można poznać pachinko takim, jakie jest naprawdę ciekawe: jako grę światła, dźwięku i fizyki."
      />
      <section className="section">
        <div className="container split">
          <div className="prose">
            <h2 style={{ marginTop: 0 }}>Skąd ten pomysł</h2>
            <p>
              Pomysł wziął się z prostej obserwacji: gdy ktoś pierwszy raz siada przy automacie pachinko, po kilku
              minutach zapomina o wszystkim poza ruchem kulek. Nie pyta o wygrane. Fascynuje go fizyka, dźwięk i rytm
              gry.
            </p>
            <p>
              Dlatego postanowiliśmy otworzyć salę, w której można grać tak, jak w kręgielni:
              płacisz za czas i dobrze się bawisz. Bez obstawiania i bez nagród, które zmieniają zabawę w coś innego.
            </p>
            <h2>Jak dbamy o automaty</h2>
            <p>
              Każdy automat przechodzi u nas renowację: czyszczenie planszy, regulację gwoździków, wymianę sprężyn i
              przegląd elektroniki. Usuwamy z nich mechanizmy wypłat i wrzutniki, dzięki czemu służą wyłącznie do gry
              rekreacyjnej. Codziennie przed otwarciem sprawdzamy każde stanowisko.
            </p>
          </div>
          <figure className="figure">
            <Image src="/img/hall-viz.webp" alt="Sala z automatami pachinko przygotowana do otwarcia" width={1600} height={1000} sizes="(max-width: 860px) 100vw, 50vw" />
            <figcaption className="image-disclosure">Wizualizacja AI</figcaption>
          </figure>
        </div>
      </section>
      <section className="section alt">
        <div className="container">
          <h2>Nasze zasady</h2>
          <div className="grid grid-3" style={{ marginTop: 30 }}>
            <div className="card">
              <h3>Przejrzystość</h3>
              <p>Jedna cena za czas gry, podana z góry. Żadnych opłat w trakcie i żadnych pakietów z gwiazdką.</p>
            </div>
            <div className="card">
              <h3>Rozrywka bez ryzyka</h3>
              <p>
                Nie przyjmujemy stawek i nie wydajemy nagród. Nie organizujemy też konkursów, w których wynik gry daje
                prawo do czegokolwiek.
              </p>
            </div>
            <div className="card">
              <h3>Szacunek dla gości</h3>
              <p>
                Dbamy o ciszę w herbaciarni, czystość stanowisk i dostępność dla osób z niepełnosprawnościami. Obsługa
                zawsze chętnie pomoże.
              </p>
            </div>
            <div className="card">
              <h3>Bez alkoholu</h3>
              <p>Nie serwujemy alkoholu i nie wpuszczamy osób nietrzeźwych. Pachinko jest wystarczająco wciągające.</p>
            </div>
            <div className="card">
              <h3>Kultura, nie tylko gra</h3>
              <p>Opowiadamy o historii automatów, parzymy japońskie herbaty i chętnie polecamy książki o Japonii.</p>
            </div>
            <div className="card">
              <h3>Zdrowy rozsądek</h3>
              <p>
                Zachęcamy do przerw co godzinę. Długie wieczory przy automatach są fajne, ale herbata i rozmowa też.
              </p>
            </div>
          </div>
        </div>
      </section>
      <Cta />
    </>
  );
}
