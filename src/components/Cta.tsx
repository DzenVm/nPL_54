import Link from "next/link";

export default function Cta({
  title = "Przyjdź i zagraj pierwszą sesję",
  text = "Pierwsze wprowadzenie od obsługi jest zawsze w cenie. Wybierz czas, usiądź przy automacie i po prostu się baw.",
}: {
  title?: string;
  text?: string;
}) {
  return (
    <section className="section">
      <div className="container">
        <div className="cta">
          <h2>{title}</h2>
          <p className="lead">{text}</p>
          <div className="btn-row">
            <Link href="/kontakt" className="btn btn-primary">
              Zarezerwuj automat
            </Link>
            <Link href="/cennik" className="btn btn-ghost">
              Zobacz cennik
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
