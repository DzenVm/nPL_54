import Link from "next/link";

export default function PageHero({
  eyebrow,
  title,
  lead,
  crumb,
}: {
  eyebrow: string;
  title: string;
  lead: string;
  crumb: string;
}) {
  return (
    <section className="page-hero">
      <div className="container">
        <nav className="breadcrumbs" aria-label="Okruszki">
          <Link href="/">Start</Link> / <span>{crumb}</span>
        </nav>
        <span className="eyebrow">{eyebrow}</span>
        <h1>{title}</h1>
        <p className="lead">{lead}</p>
      </div>
    </section>
  );
}
