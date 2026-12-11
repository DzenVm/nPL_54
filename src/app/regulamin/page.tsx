import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import { operatorText } from "@/lib/operator";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Regulamin",
  description: "Regulamin korzystania z sali pachinko: zasady sesji, rezerwacji, płatności i bezpieczeństwa.",
  alternates: { canonical: "/regulamin" },
};

export default function Page() {
  return (
    <>
      <PageHero crumb="Regulamin" eyebrow="Dokumenty" title="Regulamin sali" lead="Obowiązuje od 1 grudnia 2026 r." />
      <section className="section">
        <div className="container prose">
          <h2>§1. Postanowienia ogólne</h2>
          <ol>
            <li>Regulamin określa zasady korzystania z sali pachinko w {site.city === "Warszawa" ? "Warszawie" : site.city} (dalej: „Sala”) oraz ze strony {site.domain}.</li>
            <li>Operatorem Sali jest {operatorText} (dalej: „Operator”).</li>
            <li>Sala jest miejscem rozrywki rekreacyjnej. Operator świadczy usługę udostępnienia automatu do gry pachinko na określony czas.</li>
          </ol>

          <h2>§2. Charakter usługi i wyłączenie gier hazardowych</h2>
          <ol>
            <li>Opłata pobierana jest wyłącznie za czas korzystania z automatu i nie stanowi stawki ani zakładu.</li>
            <li>Gra nie wiąże się z możliwością uzyskania jakiejkolwiek wygranej pieniężnej lub rzeczowej. Kulki stanowią wyposażenie automatu, nie są przedmiotem obrotu i nie podlegają wymianie na pieniądze, żetony, bony, punkty ani nagrody, ani w Sali, ani poza nią.</li>
            <li>Automaty nie posiadają wrzutników monet lub banknotów ani mechanizmów wypłat. Wynik gry nie ma wartości materialnej.</li>
            <li>Operator nie prowadzi gier hazardowych w rozumieniu ustawy z dnia 19 listopada 2009 r. o grach hazardowych.</li>
            <li>Zabronione jest organizowanie przez gości jakichkolwiek zakładów lub gier o pieniądze związanych z wynikami gry w Sali. Osoby naruszające ten zakaz zostaną wyproszone bez zwrotu opłaty.</li>
          </ol>

          <h2>§3. Sesje i ceny</h2>
          <ol>
            <li>Aktualny cennik jest dostępny na stronie w zakładce Cennik oraz przy wejściu do Sali. Ceny są cenami brutto.</li>
            <li>Opłatę uiszcza się z góry, przed rozpoczęciem sesji. W trakcie sesji nie są pobierane żadne dodatkowe opłaty za grę.</li>
            <li>Czas sesji liczony jest od chwili zajęcia automatu. Niewykorzystany czas nie przechodzi na kolejną wizytę, z wyjątkiem karnetu.</li>
            <li>Karnet 5 × 60 minut jest ważny 90 dni od daty zakupu. Karta podarunkowa jest ważna 12 miesięcy.</li>
          </ol>

          <h2>§4. Rezerwacje</h2>
          <ol>
            <li>Rezerwacji można dokonać poprzez formularz na stronie lub e-mailem na adres {site.email}.</li>
            <li>Rezerwacja jest bezpłatna i staje się wiążąca po potwierdzeniu przez Operatora.</li>
            <li>Rezerwacja indywidualna jest utrzymywana przez 15 minut od wskazanej godziny.</li>
            <li>Rezerwację grupową można bezpłatnie odwołać lub zmienić liczbę uczestników do 24 godzin przed terminem.</li>
          </ol>

          <h2>§5. Wiek i zasady wstępu</h2>
          <ol>
            <li>Osoby od 16. roku życia mogą korzystać z Sali samodzielnie. Osoby w wieku 10–15 lat wyłącznie pod opieką osoby pełnoletniej.</li>
            <li>Po godzinie 20:00 w Sali mogą przebywać wyłącznie osoby pełnoletnie. Obsługa może poprosić o okazanie dokumentu tożsamości.</li>
            <li>Operator może odmówić wstępu osobom nietrzeźwym, pod wpływem środków odurzających lub zachowującym się w sposób zagrażający innym.</li>
            <li>W Sali obowiązuje zakaz palenia tytoniu i e-papierosów oraz wnoszenia alkoholu.</li>
          </ol>

          <h2>§6. Korzystanie z automatów</h2>
          <ol>
            <li>Goście korzystają z automatów zgodnie z instrukcją obsługi i poleceniami personelu.</li>
            <li>Zabronione jest uderzanie w automaty, otwieranie obudów i wynoszenie kulek poza Salę.</li>
            <li>Za szkody wyrządzone umyślnie gość odpowiada na zasadach ogólnych Kodeksu cywilnego.</li>
          </ol>

          <h2>§7. Reklamacje</h2>
          <ol>
            <li>Reklamacje można składać na miejscu lub e-mailem na adres {site.email}.</li>
            <li>Operator rozpatruje reklamację w terminie 14 dni od jej otrzymania. W przypadku awarii automatu, której nie da się usunąć, gościowi przysługuje inny automat lub zwrot proporcjonalnej części opłaty.</li>
          </ol>

          <h2>§8. Postanowienia końcowe</h2>
          <ol>
            <li>W sprawach nieuregulowanych stosuje się przepisy prawa polskiego, w szczególności Kodeksu cywilnego i ustawy o prawach konsumenta.</li>
            <li>Operator może zmienić regulamin z ważnych przyczyn. Zmiany nie dotyczą sesji i rezerwacji potwierdzonych przed ich wejściem w życie.</li>
          </ol>
        </div>
      </section>
    </>
  );
}
