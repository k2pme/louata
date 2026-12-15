import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import PageHead from "@/components/PageHead";
import { BRAND, WA_LINK } from "@/lib/data";

export const metadata: Metadata = { title: "Sur-mesure", description: `Confection sur-mesure et retouches ${BRAND.name} à Brazzaville.` };

const STEPS = [
  ["1. L'échange", "Vous nous écrivez sur WhatsApp avec votre idée, une photo d'inspiration ou le modèle souhaité."],
  ["2. Les mesures", "On prend vos mesures à l'atelier (ou on vous guide à distance) et on choisit le tissu ensemble."],
  ["3. La confection", "Votre pièce est confectionnée à Brazzaville avec soin, selon vos mesures."],
  ["4. La livraison", "Essayage/retrait à l'atelier ou livraison. Des retouches d'ajustement restent possibles."],
];

export default function SurMesure() {
  return (
    <>
      <PageHead eyebrow="Atelier LOUATA" title="Sur-mesure" lead="Une tenue pensée pour vous : votre style, vos mesures, votre tissu. Du croquis à la dernière couture." />
      <section>
        <div className="wrap man-grid">
          <figure className="photo-fig" data-sd="" style={{ aspectRatio: "4/5", maxHeight: 560, position: "relative" }}>
            <Image src="/photos/louata/sur-mesure.jpg" alt="Confection sur-mesure LOUATA" fill sizes="(max-width:960px) 100vw, 560px" />
            <figcaption>Confection sur-mesure</figcaption>
          </figure>
          <div>
            <p className="eyebrow">Comment ça marche</p>
            <h2 style={{ margin: ".6rem 0 1.4rem" }}>Votre pièce, étape par étape</h2>
            <div className="pillars" style={{ gridTemplateColumns: "1fr" }}>
              {STEPS.map(([h, p], i) => <div key={h} className="pillar" data-sd="" style={{ "--d": 40 + i * 30 } as React.CSSProperties}><h3 style={{ fontSize: "1.1rem" }}>{h}</h3><p>{p}</p></div>)}
            </div>
            <div className="cta" style={{ marginTop: "1.6rem" }}>
              <a href={`${WA_LINK}?text=${encodeURIComponent("Bonjour LOUATA, je souhaite une tenue sur-mesure.")}`} target="_blank" rel="noopener" className="btn btn-dark">Demander un devis WhatsApp</a>
              <Link href="/boutique?c=sur-mesure" className="btn btn-line">Voir les modèles</Link>
            </div>
          </div>
        </div>
      </section>
      <section className="manifesto">
        <div className="wrap info">
          {[["Tenues de cérémonie", "Mariage, dot, sortie officielle : une pièce unique qui vous ressemble."],
            ["Tenue professionnelle", "Le style LOUATA au bureau — moderne, confortable, affirmé."],
            ["Retouches", "Ajustement et retouches sur vos tenues à l'atelier Poto-Poto."]].map(([h, p]) => (
            <div key={h} className="rise" data-sd=""><h3 style={{ color: "var(--gold)" }}>{h}</h3><p style={{ color: "#d7cbb9" }}>{p}</p></div>
          ))}
        </div>
      </section>
    </>
  );
}
