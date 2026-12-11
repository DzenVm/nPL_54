import type { Metadata } from "next";
import Image from "next/image";
import Cta from "@/components/Cta";
import PageHero from "@/components/PageHero";

export const metadata: Metadata = {
  title: "Jak grać w pachinko – zasady i poradnik dla początkujących",
  description:
    "Czym jest pachinko, jak działa automat, jak regulować siłę wystrzału i co oznaczają tulipany. Prosty poradnik przed pierwszą wizytą.",
  alternates: { canonical: "/jak-grac" },
};

export default function Page() {
  return (
    <>
      <PageHero
        crumb="Jak grać"
        eyebrow="Poradnik"
        title="Jak grać w pachinko? Wszystko, co warto wiedzieć przed pierwszą sesją"
        lead="Pachinko wygląda na skomplikowane, ale podstawy opanujesz w kilka minut. Poniżej wyjaśniamy, skąd się wzięło, jak zbudowany jest automat i co właściwie robisz, kiedy kręcisz pokrętłem."
      />
      <section className="section">
        <div className="container split">
          <div className="prose">
            <h2 style={{ marginTop: 0 }}>Krótka historia</h2>
            <p>
              Pachinko wyrosło z europejskiego bilardu stołowego, który w latach 20. XX wieku trafił do Japonii. Plansza
              z czasem stanęła pionowo, gwoździków przybyło, a kulki zaczęto wystrzeliwać sprężyną. Po wojnie automaty
              opanowały całe ulice japońskich miast, a ich charakterystyczny szum stał się częścią miejskiego krajobrazu.
            </p>
            <p>
              Nazwa pochodzi od onomatopei: „pachi-pachi” to dźwięk kulek uderzających o metal. U nas usłyszysz go od
              progu.
            </p>
          </div>
          <figure className="figure">
            <Image src="/img/pins-viz.webp" alt="Plansza pachinko z gwoździkami i kulkami w ruchu" width={1400} height={1000} sizes="(max-width: 860px) 100vw, 50vw" />
            <figcaption className="image-disclosure">Wizualizacja AI</figcaption>
          </figure>
        </div>
      </section>

      <section className="section alt">
        <div className="container">
          <h2>Budowa automatu</h2>
          <p className="lead">Pięć elementów, które zobaczysz przy każdym stanowisku.</p>
          <div className="grid grid-3" style={{ marginTop: 30 }}>
            <div className="card">
              <h3>Plansza z gwoździkami</h3>
              <p>
                Pionowa tablica z kilkuset mosiężnymi gwoździkami. Każda kulka odbija się od nich inaczej, dlatego żadne
                dwa przejścia nie są takie same.
              </p>
            </div>
            <div className="card">
              <h3>Pokrętło wystrzału</h3>
              <p>
                Prawą ręką regulujesz siłę sprężyny. Mocniej to kulki lecące wysoko i po zewnętrznej, słabiej to krótszy
                tor bliżej środka.
              </p>
            </div>
            <div className="card">
              <h3>Koszyk na kulki</h3>
              <p>Górna tacka podaje kulki do wyrzutni. Gdy się opróżni, obsługa dosypuje kolejną porcję.</p>
            </div>
            <div className="card">
              <h3>Tulipany i bramki</h3>
              <p>
                Małe kieszenie na planszy. Gdy kulka do nich wpadnie, automat reaguje światłem, dźwiękiem i animacją, a
                czasem otwiera dodatkowe bramki.
              </p>
            </div>
            <div className="card">
              <h3>Ekran lub bęben</h3>
              <p>
                W nowszych automatach na środku jest ekran z animacjami, w starszych mechaniczny bęben. To serce
                widowiska.
              </p>
            </div>
            <div className="card">
              <h3>Dolna tacka</h3>
              <p>Tu trafiają kulki, które zwraca automat. Wystarczy przesypać je z powrotem do górnego koszyka.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container split rev">
          <div>
            <h2>Pierwsza sesja krok po kroku</h2>
            <ol className="steps">
              <li>
                <h3>Usiądź wygodnie</h3>
                <p>Ustaw krzesło tak, by plansza była na wysokości oczu, a prawa ręka swobodnie sięgała pokrętła.</p>
              </li>
              <li>
                <h3>Znajdź „słodki punkt”</h3>
                <p>
                  Powoli przekręcaj pokrętło i obserwuj, gdzie lądują kulki. Większość graczy szuka ustawienia, przy
                  którym kulki spadają lewą stroną w okolice środkowej kieszeni.
                </p>
              </li>
              <li>
                <h3>Trzymaj rytm</h3>
                <p>Nie musisz ciągle poprawiać siły. Stałe ustawienie i obserwacja dają więcej frajdy niż nerwowe kręcenie.</p>
              </li>
              <li>
                <h3>Zmieniaj automaty</h3>
                <p>Każdy model ma inny układ gwoździków i inne animacje. W ramach sesji możesz przesiąść się na wolne stanowisko.</p>
              </li>
            </ol>
          </div>
          <figure className="figure">
            <Image src="/img/balls-viz.webp" alt="Kulki do pachinko gotowe do gry" width={1400} height={1000} sizes="(max-width: 860px) 100vw, 50vw" />
            <figcaption className="image-disclosure">Wizualizacja AI</figcaption>
          </figure>
        </div>
      </section>

      <section className="section alt">
        <div className="container grid grid-2">
          <div className="card">
            <h2 style={{ fontSize: "1.5rem" }}>Savoir-vivre na sali</h2>
            <ul>
              <li>Nie zajmuj dwóch automatów naraz. Inni też chcą zagrać.</li>
              <li>Nie uderzaj w szybę ani obudowę. Jeśli kulka utknie, zawołaj obsługę.</li>
              <li>Kulki zostają przy automacie, nie wynoś ich poza salę.</li>
              <li>Napoje stawiaj na półkach obok stanowiska, nie na automacie.</li>
              <li>Rozmowa przez telefon w herbaciarni, nie przy sąsiednim graczu.</li>
            </ul>
          </div>
          <div className="card">
            <h2 style={{ fontSize: "1.5rem" }}>Mały słowniczek</h2>
            <ul>
              <li><strong>Tama</strong> to stalowa kulka o średnicy 11 mm.</li>
              <li><strong>Kugi</strong> to gwoździki na planszy.</li>
              <li><strong>Chakki</strong> to „tulipan”, kieszeń, która może się otworzyć.</li>
              <li><strong>Hesokan</strong> to centralna kieszeń pod ekranem.</li>
              <li><strong>Kakuhen</strong> to tryb z intensywniejszą animacją. U nas wyłącznie efekt wizualny.</li>
            </ul>
          </div>
        </div>
        <div className="container">
          <div className="notice" style={{ marginTop: 30 }}>
            <h3>Ważne</h3>
            <p style={{ marginBottom: 0 }}>
              W Japonii kulki bywają wymieniane na nagrody. U nas tego nie ma: kulki są wyposażeniem automatu, a wynik
              gry nie ma żadnej wartości. Grasz wyłącznie dla przyjemności.
            </p>
          </div>
        </div>
      </section>
      <Cta title="Teoria za tobą, czas na praktykę" />
    </>
  );
}
