import type { Metadata } from "next";
import Link from "next/link";
import PageHead from "@/components/PageHead";
import ProgressiveImage from "@/components/ProgressiveImage";
import { BRAND, SERVICES, WA_LINK } from "@/lib/data";

export const metadata: Metadata = { title: "Sur-mesure & services", description: `Services de l'atelier ${BRAND.name} à Brazzaville : confection sur-mesure, tenues de cérémonie et retouches.` };

const STEPS = [
  ["1. L'échange", "Vous nous écrivez sur WhatsApp avec votre idée, une photo d'inspiration ou le modèle souhaité."],
  ["2. Les mesures", "On prend vos mesures à l'atelier (ou on vous guide à distance) et on choisit le tissu ensemble."],
  ["3. La confection", "Votre pièce est confectionnée à Brazzaville avec soin, selon vos mesures."],
  ["4. La livraison", "Essayage/retrait à l'atelier ou livraison. Des retouches d'ajustement restent possibles."],
];

const fmt = (xaf: number) => new Intl.NumberFormat("fr-FR").format(xaf) + " FCFA";

export default function SurMesure() {
  return (
    <>
      <PageHead eyebrow="Atelier LOUATA — services" title="Sur-mesure" lead="Les services de l'atelier, hors boutique : une tenue pensée pour vous, votre style, vos mesures, votre tissu. Du croquis à la dernière couture." />

      <section>
        <div className="wrap">
          <div className="sec-head" data-sd="">
            <div><p className="eyebrow">Prestations de l&apos;atelier</p><h2>Les services LOUATA</h2></div>
            <p>Ces prestations ne sont pas des articles vendus en boutique : elles sont réalisées à l&apos;atelier, sur rendez-vous ou sur devis WhatsApp.</p>
          </div>
          <div className="services">
            {SERVICES.map(s => (
              <article key={s.slug} className="service-card" data-sd="">
                <div className="sc-img">
                  <ProgressiveImage src={s.images[0]} alt={s.name} fill sizes="(max-width:960px) 100vw, 380px" />
                  <span className="sc-tag">{s.tag}</span>
                </div>
                <div className="sc-content">
                  <h3>{s.name}</h3>
                  <p className="sc-price">À partir de {fmt(s.price)}</p>
                  <p>{s.desc}</p>
                  <ul>{s.details.map(d => <li key={d}>{d}</li>)}</ul>
                  <a href={`${WA_LINK}?text=${encodeURIComponent(`Bonjour LOUATA, je souhaite un devis pour : ${s.name}.`)}`} target="_blank" rel="noopener" className="btn btn-dark">Demander un devis</a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="manifesto">
        <div className="wrap man-grid">
          <figure className="photo-fig" data-sd="" style={{ aspectRatio: "4/5", maxHeight: 560, position: "relative" }}>
            <ProgressiveImage src="/photos/louata/officiel/robe-perles-2.jpg" alt="Confection sur-mesure LOUATA" fill sizes="(max-width:960px) 100vw, 560px" />
            <figcaption>Confection sur-mesure</figcaption>
          </figure>
          <div>
            <p className="eyebrow">Comment ça marche</p>
            <h2 style={{ margin: ".6rem 0 1.4rem" }}>Votre pièce, étape par étape</h2>
            <div className="pillars" style={{ gridTemplateColumns: "1fr" }}>
              {STEPS.map(([h, p], i) => <div key={h} className="pillar" data-sd="" style={{ "--d": 40 + i * 30 } as React.CSSProperties}><h3 style={{ fontSize: "1.1rem" }}>{h}</h3><p>{p}</p></div>)}
            </div>
            <div className="cta" style={{ marginTop: "1.6rem" }}>
              <a href={`${WA_LINK}?text=${encodeURIComponent("Bonjour LOUATA, je souhaite une tenue sur-mesure.")}`} target="_blank" rel="noopener" className="btn btn-light">Demander un devis WhatsApp</a>
              <Link href="/boutique" className="btn btn-ghost">Voir les articles en boutique</Link>
            </div>
          </div>
        </div>
      </section>

      <section>
        <div className="wrap info">
          {[["Tenues de cérémonie", "Mariage, dot, sortie officielle : une pièce unique qui vous ressemble."],
            ["Tenue professionnelle", "Le style LOUATA au bureau — moderne, confortable, affirmé."],
            ["Retouches", "Ajustement et retouches sur vos tenues à l'atelier Poto-Poto."]].map(([h, p]) => (
            <div key={h} className="rise" data-sd=""><h3>{h}</h3><p>{p}</p></div>
          ))}
        </div>
      </section>
    </>
  );
}
