import type { Metadata } from "next";
import Cta from "@/components/Cta";
import FaqList from "@/components/FaqList";
import PageHero from "@/components/PageHero";
import { faq } from "@/lib/site";

export const metadata: Metadata = {
  title: "FAQ – najczęstsze pytania o salę pachinko",
  description:
    "Odpowiedzi na pytania o ceny, zasady, wiek, rezerwacje i to, dlaczego nasze pachinko nie jest hazardem.",
  alternates: { canonical: "/faq" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
};

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <PageHero
        crumb="FAQ"
        eyebrow="Pytania i odpowiedzi"
        title="Najczęściej zadawane pytania"
        lead="Nie znalazłeś odpowiedzi? Napisz do nas. Odpowiadamy w ciągu jednego dnia roboczego."
      />
      <section className="section">
        <div className="container" style={{ maxWidth: 860 }}>
          <FaqList />
        </div>
      </section>
      <Cta />
    </>
  );
}
