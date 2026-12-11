import type { Metadata } from "next";
import Image from "next/image";
import Cta from "@/components/Cta";
import PageHero from "@/components/PageHero";

export const metadata: Metadata = {
  title: "Strefy – sala główna, retro, herbaciarnia i sala kameralna",
  description:
    "Poznaj cztery strefy naszej sali pachinko: głośną salę główną, mechaniczne automaty retro, cichą herbaciarnię i salę kameralną dla grup.",
  alternates: { canonical: "/strefy" },
};

const zones = [
  {
    img: "/img/hall-viz.webp",
    alt: "Długa sala z rzędami automatów pachinko i lampionami pod sufitem",
    title: "Sala główna",
    lead: "Serce lokalu: dwa długie rzędy automatów, lampiony pod sufitem i nieustający szum kulek.",
    text: [
      "Tu stoją automaty z ekranami i animacjami, najbliższe temu, co zobaczysz w japońskich salach. Każde stanowisko ma wygodne krzesło, półkę na napój i haczyk na torbę.",
      "Dwa stanowiska są przystosowane do gry z wózka: mają obniżoną planszę i więcej miejsca pod blatem.",
    ],
  },
  {
    img: "/img/pins-viz.webp",
    alt: "Mechaniczna plansza pachinko w drewnianej obudowie",
    title: "Strefa retro",
    lead: "Automaty mechaniczne z lat 70. i 80., bez prądu, ekranów i efektów dźwiękowych.",
    text: [
      "Same sprężyny, mosiężne gwoździki i ręcznie malowane plansze. Gra jest wolniejsza i bardziej „analogowa”: słychać każdą kulkę.",
      "Strefa jest dostępna w ramach sesji 60 minut i wieczoru bez limitu. Raz w miesiącu prowadzimy tu krótkie opowieści o historii automatów.",
    ],
  },
  {
    img: "/img/lounge-viz.webp",
    alt: "Herbaciarnia z drewnianym barem, czajnikami i papierowymi lampionami",
    title: "Herbaciarnia",
    lead: "Wyciszone pomieszczenie za ścianką z papieru shoji, z barem i niskimi stołkami.",
    text: [
      "Parzymy japońskie herbaty: senchę, genmaichę i hojichę, a do tego proste przekąski, takie jak onigiri czy mochi. Napojów alkoholowych nie podajemy.",
      "To dobre miejsce na przerwę między sesjami albo spokojną rozmowę, bo dźwięki sali dochodzą tu wyraźnie przytłumione.",
    ],
  },
  {
    img: "/img/group-viz.webp",
    alt: "Sala kameralna z automatami pachinko",
    title: "Sala kameralna",
    lead: "Wydzielone pomieszczenie z ośmioma automatami i ekranem z tablicą wyników.",
    text: [
      "Przeznaczone dla grup od 6 do 16 osób. Tablica pokazuje, kto trafił najwięcej kieszeni, ale wynik służy wyłącznie zabawie i nie wiąże się z żadną nagrodą.",
      "Szczegóły organizacji wydarzeń znajdziesz w zakładce Dla grup.",
    ],
  },
];

export default function Page() {
  return (
    <>
      <PageHero
        crumb="Strefy"
        eyebrow="Wnętrza"
        title="Cztery strefy, każda na inny nastrój"
        lead="Możesz spędzić całą sesję w jednym miejscu albo przechodzić między strefami. W ramach wykupionego czasu wszystkie są do twojej dyspozycji (strefa retro od sesji 60 minut)."
      />
      {zones.map((z, i) => (
        <section key={z.title} className={`section${i % 2 ? " alt" : ""}`}>
          <div className={`container split${i % 2 ? " rev" : ""}`}>
            <div>
              <span className="eyebrow">Strefa {i + 1}</span>
              <h2>{z.title}</h2>
              <p className="lead">{z.lead}</p>
              {z.text.map((t) => (
                <p key={t}>{t}</p>
              ))}
            </div>
            <figure className="figure">
              <Image src={z.img} alt={z.alt} width={1600} height={1000} sizes="(max-width: 860px) 100vw, 50vw" />
              <figcaption className="image-disclosure">Wizualizacja AI</figcaption>
            </figure>
          </div>
        </section>
      ))}
      <Cta title="Którą strefę wybierzesz na start?" />
    </>
  );
}
