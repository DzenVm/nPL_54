import Image from "next/image";
import Link from "next/link";
import Cta from "@/components/Cta";
import FaqList from "@/components/FaqList";
import { prices, site } from "@/lib/site";

export const metadata = { alternates: { canonical: "/" } };

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "EntertainmentBusiness",
  name: "Salon Pachinko Warszawa",
  description: site.description,
  url: site.url,
  email: site.email,
  ...(site.phone ? { telephone: site.phone } : {}),
  address: {
    "@type": "PostalAddress",
    addressLocality: site.city,
    addressCountry: "PL",
    ...(site.address ? { streetAddress: site.address, postalCode: site.postalCode } : {}),
  },
  priceRange: "24–169 zł",
  openingHours: ["Mo-Th 14:00-23:00", "Fr 14:00-01:00", "Sa 12:00-01:00", "Su 12:00-22:00"],
};

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <section className="hero">
        <div className="hero-bg">
          <Image src="/img/hero-viz.webp" alt="Rząd podświetlonych automatów pachinko w przyciemnionej sali" fill priority sizes="100vw" />
        </div>
        <span className="image-disclosure hero-disclosure">Wizualizacja AI</span>
        <div className="container">
          <div className="hero-content">
            <span className="eyebrow">Pachinko w Warszawie · bez stawek · bez wygranych</span>
            <h1>
              Japońskie pachinko jako <em>czysta rozrywka</em>, za stałą cenę za czas gry
            </h1>
            <p className="lead">
              Siadasz przy prawdziwym automacie, kręcisz pokrętłem i patrzysz, jak stalowe kulki odbijają się od setek
              mosiężnych gwoździków. Płacisz z góry za 30 albo 60 minut. Kulki są w cenie, a w trakcie gry nie
              wydajesz już ani złotówki.
            </p>
            <div className="btn-row">
              <Link href="/kontakt" className="btn btn-primary">
                Zarezerwuj automat
              </Link>
              <Link href="/jak-grac" className="btn btn-ghost">
                Jak to działa?
              </Link>
            </div>
            <ul className="badges">
              <li>Od 24 zł za 30 minut</li>
              <li>Kulki bez limitu w cenie</li>
              <li>Wprowadzenie od obsługi gratis</li>
            </ul>
          </div>
        </div>
      </section>

      <div className="container">
        <div className="usp">
          <div>
            <strong>0 zł</strong>
            Tyle dopłacasz w trakcie gry. Cena sesji jest znana z góry i nic do niej nie dochodzi.
          </div>
          <div>
            <strong>0 stawek</strong>
            Nie obstawiasz i niczego nie ryzykujesz. Kulki nie mają wartości i zostają na sali.
          </div>
          <div>
            <strong>100% gry</strong>
            Liczy się tylko dźwięk, światło i ruch kulek, czyli to, za co pachinko kochają miliony ludzi.
          </div>
        </div>
      </div>

      <section className="section">
        <div className="container split">
          <div>
            <span className="eyebrow">Na czym polega nasza oferta</span>
            <h2>Płacisz za czas przy automacie, tak jak za tor w kręgielni</h2>
            <p>
              W Japonii pachinko to zjawisko kulturowe: hałaśliwe sale, tysiące kulek i hipnotyzujący rytm gry. Chcieliśmy
              pokazać tę mechanikę w Polsce bez elementu, który zwykle się z nią kojarzy, czyli bez pieniędzy na stole.
            </p>
            <p>
              Dlatego u nas nie ma żetonów do wykupienia ani nagród do zdobycia. Wybierasz długość sesji, płacisz przy
              wejściu i dostajesz automat z pełnym koszykiem kulek. Gdy koszyk się opróżni, obsługa go uzupełnia, i to
              tyle razy, ile trzeba. Wynik gry nie przekłada się na nic poza satysfakcją.
            </p>
            <p>
              Taki model ma jeszcze jedną zaletę: nikt nie spieszy się do „odegrania się”. Goście grają spokojnie,
              rozmawiają, zmieniają automaty i robią przerwy na herbatę.
            </p>
            <Link href="/o-nas" className="btn btn-ghost">
              Poznaj naszą filozofię
            </Link>
          </div>
          <figure className="figure">
            <Image src="/img/pins-viz.webp" alt="Zbliżenie planszy pachinko: mosiężne gwoździki i spadające stalowe kulki" width={1400} height={1000} sizes="(max-width: 860px) 100vw, 50vw" />
            <figcaption className="image-disclosure">Wizualizacja AI</figcaption>
          </figure>
        </div>
      </section>

      <section className="section alt">
        <div className="container">
          <div className="center">
            <span className="eyebrow">Co nas wyróżnia</span>
            <h2>Sześć powodów, żeby przyjść właśnie do nas</h2>
            <p className="lead">Konkretne rzeczy, które dostajesz przy każdej wizycie, bez gwiazdek i drobnego druku.</p>
          </div>
          <div className="grid grid-3" style={{ marginTop: 40 }}>
            <div className="card">
              <div className="icon-dot">1</div>
              <h3>Stała, jawna cena</h3>
              <p>Cennik jest krótki i widoczny przy wejściu. Nie ma opłat za kulki, dopłat ani pakietów „premium”.</p>
            </div>
            <div className="card">
              <div className="icon-dot">2</div>
              <h3>Automaty z Japonii</h3>
              <p>
                Pionowe automaty sprowadzone z japońskich sal, odnowione i serwisowane na miejscu, od klasycznych modeli
                mechanicznych po te z ekranem.
              </p>
            </div>
            <div className="card">
              <div className="icon-dot">3</div>
              <h3>Wprowadzenie w cenie</h3>
              <p>Przy pierwszej wizycie ktoś z obsługi usiądzie obok i w kilka minut pokaże, jak regulować wystrzał.</p>
            </div>
            <div className="card">
              <div className="icon-dot">4</div>
              <h3>Strefa retro</h3>
              <p>Automaty mechaniczne z lat 70. i 80., bez elektroniki: same sprężyny, gwoździki i „tulipany”.</p>
            </div>
            <div className="card">
              <div className="icon-dot">5</div>
              <h3>Herbaciarnia</h3>
              <p>Ciche miejsce obok sali, gdzie przy dzbanku sencha albo hojicha można odpocząć od dźwięku kulek.</p>
            </div>
            <div className="card">
              <div className="icon-dot">6</div>
              <h3>Wieczory dla grup</h3>
              <p>Sala kameralna z tablicą wyników na spotkania firmowe, urodziny i wieczory ze znajomymi.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container split rev">
          <div>
            <span className="eyebrow">Jak wygląda wizyta</span>
            <h2>Od wejścia do pierwszej kulki w pięć minut</h2>
            <ol className="steps">
              <li>
                <h3>Wybierasz czas</h3>
                <p>30 minut, godzina albo cały wieczór. Płacisz przy wejściu kartą, telefonem lub gotówką.</p>
              </li>
              <li>
                <h3>Dostajesz automat</h3>
                <p>Obsługa wskazuje wolne stanowisko i napełnia koszyk kulkami. Możesz też wybrać konkretną strefę.</p>
              </li>
              <li>
                <h3>Krótki instruktaż</h3>
                <p>Pokrętło, siła wystrzału, „tulipany” i bramki. Po trzech minutach wiesz, o co chodzi.</p>
              </li>
              <li>
                <h3>Grasz w swoim tempie</h3>
                <p>Kulki się kończą? Podnosisz rękę i dostajesz kolejny koszyk. Bez limitu, do końca sesji.</p>
              </li>
            </ol>
          </div>
          <figure className="figure">
            <Image src="/img/balls-viz.webp" alt="Tacka błyszczących stalowych kulek do pachinko" width={1400} height={1000} sizes="(max-width: 860px) 100vw, 50vw" />
            <figcaption className="image-disclosure">Wizualizacja AI</figcaption>
          </figure>
        </div>
      </section>

      <section className="section alt">
        <div className="container">
          <div className="center">
            <span className="eyebrow">Cennik</span>
            <h2>Cztery proste opcje</h2>
            <p className="lead">Każda cena obejmuje automat, kulki bez limitu i pomoc obsługi. Nie ma innych opłat.</p>
          </div>
          <div className="grid grid-4" style={{ marginTop: 40 }}>
            {prices.map((p) => (
              <div key={p.name} className={`card price-card${"featured" in p && p.featured ? " featured" : ""}`}>
                {"featured" in p && p.featured && <span className="tag">Najczęściej wybierane</span>}
                <h3>{p.name}</h3>
                <div className="price">
                  {p.price} <small>{p.unit}</small>
                </div>
                <p className="muted" style={{ fontSize: "0.95rem" }}>
                  {p.note}
                </p>
              </div>
            ))}
          </div>
          <div className="center" style={{ marginTop: 30 }}>
            <Link href="/cennik" className="btn btn-ghost">
              Pełny cennik i zasady
            </Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="notice">
            <h2>To nie jest hazard i nigdy nie będzie</h2>
            <p>
              Nasza sala działa jak kręgielnia, salon gier czy escape room: sprzedajemy czas korzystania z urządzenia
              rozrywkowego. Nie przyjmujemy żadnych stawek, nie prowadzimy gier o wygrane pieniężne ani rzeczowe, a kulki
              ani wyniki nie mogą zostać wymienione na pieniądze, bony, żetony czy nagrody, także poza salą.
            </p>
            <p style={{ marginBottom: 0 }}>
              Automaty są przystosowane do gry rekreacyjnej: nie mają wrzutnika na monety ani banknoty i nie mają systemu
              wypłat. Szczegóły znajdziesz w <Link href="/regulamin">regulaminie</Link>.
            </p>
          </div>
        </div>
      </section>

      <section className="section alt">
        <div className="container">
          <div className="center" style={{ marginBottom: 40 }}>
            <span className="eyebrow">Wnętrza</span>
            <h2>Cztery strefy, cztery nastroje</h2>
            <p className="lead">
              Głośna sala główna, nostalgiczna strefa retro, cicha herbaciarnia i sala kameralna dla grup.
            </p>
          </div>
          <div className="gallery">
            <figure className="figure">
              <Image src="/img/hall-viz.webp" alt="Sala główna z dwoma rzędami automatów pachinko i lampionami" width={1600} height={1000} sizes="(max-width: 760px) 100vw, 50vw" />
              <figcaption className="image-disclosure">Wizualizacja AI</figcaption>
            </figure>
            <figure className="figure">
              <Image src="/img/lounge-viz.webp" alt="Herbaciarnia z drewnianym barem, czajnikami i papierowymi lampionami" width={1600} height={1000} sizes="(max-width: 760px) 50vw, 25vw" />
              <figcaption className="image-disclosure">Wizualizacja AI</figcaption>
            </figure>
            <figure className="figure">
              <Image src="/img/group-viz.webp" alt="Sala kameralna z automatami pachinko" width={1600} height={1000} sizes="(max-width: 760px) 50vw, 25vw" />
              <figcaption className="image-disclosure">Wizualizacja AI</figcaption>
            </figure>
            <figure className="figure">
              <Image src="/img/pins-viz.webp" alt="Plansza automatu z gwoździkami i kieszeniami w kształcie tulipana" width={1400} height={1000} sizes="(max-width: 760px) 50vw, 25vw" />
              <figcaption className="image-disclosure">Wizualizacja AI</figcaption>
            </figure>
            <figure className="figure">
              <Image src="/img/balls-viz.webp" alt="Stalowe kulki do pachinko na drewnianej tacce" width={1400} height={1000} sizes="(max-width: 760px) 50vw, 25vw" />
              <figcaption className="image-disclosure">Wizualizacja AI</figcaption>
            </figure>
          </div>
          <div className="center" style={{ marginTop: 30 }}>
            <Link href="/strefy" className="btn btn-ghost">
              Zobacz wszystkie strefy
            </Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container split">
          <div>
            <span className="eyebrow">Godziny otwarcia</span>
            <h2>Otwarte siedem dni w tygodniu</h2>
            <p className="muted">
              Po 20:00 na sali przebywają wyłącznie osoby pełnoletnie. W piątki i soboty wieczorem polecamy wcześniejszą
              rezerwację.
            </p>
            <ul className="hours">
              {site.hours.map((h) => (
                <li key={h.days}>
                  <span>{h.days}</span>
                  <strong>{h.time}</strong>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <span className="eyebrow">Najczęstsze pytania</span>
            <h2>Krótko i konkretnie</h2>
            <FaqList limit={4} />
            <Link href="/faq">Wszystkie pytania i odpowiedzi →</Link>
          </div>
        </div>
      </section>

      <Cta />
    </>
  );
}
