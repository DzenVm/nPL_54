"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";
import { site } from "@/lib/site";

export default function ContactForm() {
  const [sent, setSent] = useState(false);

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    const subject = `Rezerwacja: ${d.get("type")} (${d.get("date") || "termin do ustalenia"})`;
    const body = [
      `Imię: ${d.get("name")}`,
      `E-mail: ${d.get("email")}`,
      `Rodzaj wizyty: ${d.get("type")}`,
      `Liczba osób: ${d.get("people")}`,
      `Preferowany termin: ${d.get("date") || "-"} ${d.get("time") || ""}`,
      "",
      `${d.get("message") || ""}`,
    ].join("\n");
    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  }

  return (
    <form className="form" onSubmit={onSubmit}>
      <div className="form-row">
        <label>
          Imię
          <input name="name" required autoComplete="given-name" />
        </label>
        <label>
          E-mail
          <input name="email" type="email" required autoComplete="email" />
        </label>
      </div>
      <div className="form-row">
        <label>
          Rodzaj wizyty
          <select name="type" defaultValue="Sesja 60 minut">
            <option>Sesja 30 minut</option>
            <option>Sesja 60 minut</option>
            <option>Wieczór bez limitu</option>
            <option>Karnet 5 × 60 minut</option>
            <option>Wydarzenie dla grupy</option>
          </select>
        </label>
        <label>
          Liczba osób
          <input name="people" type="number" min={1} max={40} defaultValue={2} required />
        </label>
      </div>
      <div className="form-row">
        <label>
          Preferowany dzień
          <input name="date" type="date" />
        </label>
        <label>
          Godzina
          <input name="time" type="time" />
        </label>
      </div>
      <label>
        Wiadomość (opcjonalnie)
        <textarea name="message" placeholder="Np. potrzebne stanowisko dostępne dla wózka, urodziny, pytanie o strefę retro…" />
      </label>
      <label className="check">
        <input type="checkbox" required />
        <span>
          Zapoznałem się z <Link href="/polityka-prywatnosci">polityką prywatności</Link> i zgadzam się na użycie podanych
          danych wyłącznie w celu obsługi rezerwacji.
        </span>
      </label>
      <div>
        <button className="btn btn-primary" type="submit">
          Wyślij zapytanie
        </button>
      </div>
      <p className="muted" style={{ fontSize: "0.88rem", margin: 0 }}>
        Po kliknięciu otworzy się twój program pocztowy z gotową wiadomością do {site.email}. Odpowiadamy w ciągu jednego
        dnia roboczego. Rezerwacja jest bezpłatna i nie wymaga przedpłaty.
      </p>
      {sent && (
        <p className="form-msg" role="status">
          Jeśli program pocztowy się nie otworzył, napisz bezpośrednio na <a href={`mailto:${site.email}`}>{site.email}</a>.
        </p>
      )}
    </form>
  );
}
