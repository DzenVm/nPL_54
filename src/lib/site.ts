/**
 * Central business data. Before running ads, fill in the operator's real details
 * (legal name, NIP, street address, phone): fields left empty are hidden on the site.
 */
type Site = {
  domain: string; url: string; label: string; city: string; email: string; phone: string; address: string;
  postalCode: string; operatorName: string; nip: string; hours: { days: string; time: string }[]; description: string;
};

export const site: Site = {
  domain: "ravqonexil.online",
  url: "https://ravqonexil.online",
  /** Descriptive label shown in the header: not a brand name. */
  label: "Salon Pachinko",
  city: "Warszawa",
  email: "kontakt@ravqonexil.online",
  phone: "",
  address: "",
  postalCode: "",
  operatorName: "",
  nip: "",
  hours: [
    { days: "Poniedziałek – czwartek", time: "14:00 – 23:00" },
    { days: "Piątek", time: "14:00 – 01:00" },
    { days: "Sobota", time: "12:00 – 01:00" },
    { days: "Niedziela", time: "12:00 – 22:00" },
  ],
  description:
    "Sala japońskiego pachinko w Warszawie w formule czystej rozrywki: płacisz stałą cenę za czas gry, kulki są w cenie, nie ma stawek, wygranych ani nagród.",
};

export const nav = [
  { href: "/", label: "Start" },
  { href: "/cennik", label: "Cennik" },
  { href: "/jak-grac", label: "Jak grać" },
  { href: "/strefy", label: "Strefy" },
  { href: "/dla-grup", label: "Dla grup" },
  { href: "/o-nas", label: "O nas" },
  { href: "/faq", label: "FAQ" },
  { href: "/kontakt", label: "Kontakt" },
] as const;

export const legalNav = [
  { href: "/regulamin", label: "Regulamin" },
  { href: "/polityka-prywatnosci", label: "Polityka prywatności" },
  { href: "/polityka-cookies", label: "Polityka cookies" },
] as const;

export const prices = [
  {
    name: "Sesja 30 minut",
    price: 24,
    unit: "zł / osoba",
    note: "Na pierwsze spotkanie z pachinko albo krótką przerwę w ciągu dnia.",
    items: ["Jeden automat do wyłącznej dyspozycji", "Kulki bez limitu w cenie", "Krótkie wprowadzenie od obsługi"],
  },
  {
    name: "Sesja 60 minut",
    price: 39,
    unit: "zł / osoba",
    note: "Najczęściej wybierana. Czas, by poznać kilka typów automatów.",
    items: ["Możliwość zmiany automatu w trakcie", "Kulki bez limitu w czasie sesji", "Herbata z dzbanka w cenie"],
    featured: true,
  },
  {
    name: "Wieczór bez limitu",
    price: 69,
    unit: "zł / osoba",
    note: "Od 19:00 do zamknięcia: grasz, ile chcesz, i odpoczywasz w herbaciarni.",
    items: ["Wszystkie strefy, także retro", "Kulki bez limitu", "Herbata i przekąska w cenie"],
  },
  {
    name: "Karnet 5 × 60 minut",
    price: 169,
    unit: "zł / karnet",
    note: "Ważny 90 dni, do wykorzystania w dowolne dni. Można go podarować komuś innemu.",
    items: ["Oszczędzasz 26 zł", "Bez rezerwacji w dni powszednie", "Imienny lub na okaziciela"],
  },
] as const;

export const faq = [
  {
    q: "Czy pachinko u was to hazard?",
    a: "Nie. Płacisz wyłącznie za czas korzystania z automatu, tak jak za tor w kręgielni. Nie przyjmujemy żadnych stawek, a kulek nie można wymienić na pieniądze, żetony, bony ani nagrody rzeczowe. Wynik gry nie ma żadnej wartości materialnej.",
  },
  {
    q: "Ile kosztuje wizyta?",
    a: "Sesja 30 minut kosztuje 24 zł, 60 minut 39 zł, a wieczór bez limitu 69 zł. Kulki są wliczone w cenę i nie ma żadnych dopłat w trakcie gry. Pełny cennik znajdziesz w zakładce Cennik.",
  },
  {
    q: "Czy muszę znać zasady?",
    a: "Nie. Przy pierwszej wizycie obsługa w kilka minut pokaże ci, jak działa automat: jak regulować siłę wystrzału pokrętłem i na co zwracać uwagę na planszy. Więcej przeczytasz w zakładce Jak grać.",
  },
  {
    q: "Czy trzeba robić rezerwację?",
    a: "W dni powszednie zwykle nie. W piątki i soboty wieczorem polecamy napisać wcześniej. Grupy od 6 osób prosimy o rezerwację z co najmniej trzydniowym wyprzedzeniem.",
  },
  {
    q: "Od jakiego wieku można grać?",
    a: "Osoby od 16. roku życia mogą przyjść same. Młodsi goście, od 10 lat, są mile widziani w towarzystwie dorosłego opiekuna. Po godzinie 20:00 wstęp mają wyłącznie osoby pełnoletnie.",
  },
  {
    q: "Czy mogę wynieść kulki albo zatrzymać wynik?",
    a: "Kulki są częścią wyposażenia automatu i zostają na sali. Jeśli chcesz, możesz zrobić zdjęcie tablicy z wynikami z wieczoru grupowego, ale wynik nie daje prawa do żadnej nagrody.",
  },
  {
    q: "Jak mogę zapłacić?",
    a: "Kartą, telefonem lub gotówką przy wejściu. Płacisz z góry za wybraną sesję i na miejscu nic już nie dopłacasz.",
  },
  {
    q: "Czy sala jest dostępna dla osób z niepełnosprawnościami?",
    a: "Tak. Sala główna i herbaciarnia nie mają progów, a przy dwóch automatach przygotowaliśmy stanowiska dostosowane do wózka. Daj nam znać przed wizytą, a zarezerwujemy je dla ciebie.",
  },
] as const;
