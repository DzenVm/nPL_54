# Pachinko — strona sali (Next.js)

Strona informacyjna sali pachinko w formule czystej rozrywki (bez stawek i wygranych), przygotowana pod wymagania Google Ads.

## Start

```bash
npm install
npm run dev
```

## Przed uruchomieniem reklam

Uzupełnij prawdziwe dane operatora w `src/lib/site.ts` (`operatorName`, `nip`, `address`, `postalCode`, `phone`).
Puste pola są ukrywane na stronie, a dokumenty prawne korzystają z nich automatycznie.

Opcjonalnie ustaw zmienną `NEXT_PUBLIC_GTAG_ID` (np. `AW-XXXXXXXXX`) w Vercel: tag ładuje się z Consent Mode v2 (domyślnie odmowa) i reaguje na baner cookies.

## Grafiki

Zdjęcia wnętrz i detali są wizualizacjami AI zapisanymi w `public/img/*-viz.webp`. Pozostałe ilustracje, favicon i obraz OG można wygenerować proceduralnie: `npm run images`.

## Deploy

Vercel → Import Project → ten repozytorium (framework: Next.js, bez dodatkowej konfiguracji) → Settings → Domains → `ravqonexil.online`.
