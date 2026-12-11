import Link from "next/link";

export default function NotFound() {
  return (
    <section className="section">
      <div className="container center">
        <span className="eyebrow">Błąd 404</span>
        <h1>Ta kulka wpadła poza planszę</h1>
        <p className="lead">Strona, której szukasz, nie istnieje albo została przeniesiona.</p>
        <div className="btn-row" style={{ justifyContent: "center" }}>
          <Link href="/" className="btn btn-primary">
            Wróć na stronę główną
          </Link>
        </div>
      </div>
    </section>
  );
}
