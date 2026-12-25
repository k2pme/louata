import type { Metadata } from "next";
import Link from "next/link";
import PageHead from "@/components/PageHead";
import ProgressiveImage from "@/components/ProgressiveImage";
import Words from "@/components/Words";
import { BRAND, COLLECTIONS, PRODUCTS, WA_LINK } from "@/lib/data";

export const metadata: Metadata = { title: "La marque", description: `${BRAND.name} : marque de mode congolaise fondée par ${BRAND.founder} à ${BRAND.city}. ${BRAND.slogan}` };

const PILLARS: [string, string, number][] = [
  ["Made in Congo", "Conçu et confectionné à Brazzaville, avec un savoir-faire local.", 55],
  ["Tradition & modernité", "Des coupes actuelles qui honorent l'identité africaine.", 80],
  ["Élégance accessible", "Des tenues soignées pour le quotidien comme pour les grands moments.", 105],
  ["Fait pour vous", "Du prêt-à-porter au sur-mesure, chaque pièce s'adapte à vous.", 130],
];

export default function Marque() {
  return (
    <>
      <PageHead eyebrow={`${BRAND.city} — depuis ${BRAND.founded}`} title="La marque" lead={`${BRAND.name}, c'est une mode africaine moderne, fière de ses racines et tournée vers le quotidien.`} />
      <section className="manifesto">
        <div className="wrap man-grid">
          <div>
            <p className="eyebrow">Notre vision</p>
            <Words text="« Montrer que l'on peut porter local sans sacrifier l'élégance. »" style={{ marginTop: "1rem" }} />
            <div className="pillars">
              {PILLARS.map(([h, p, d]) => <div key={h} className="pillar" data-sd="" style={{ "--d": d } as React.CSSProperties}><h3>{h}</h3><p>{p}</p></div>)}
            </div>
          </div>
          <div className="man-text">
            <figure className="photo-fig" data-sd="" style={{ aspectRatio: "4/5", maxHeight: 440, marginBottom: "1.6rem" }}>
              <ProgressiveImage src="/photos/louata/fondatrice.jpg" alt={`${BRAND.founder}, fondatrice de ${BRAND.name}`} fill sizes="(max-width:960px) 100vw, 560px" />
              <figcaption>{BRAND.founder}, fondatrice</figcaption>
            </figure>
            <p className="rise" data-sd="">Fondée en {BRAND.founded} à {BRAND.city} par {BRAND.founder}, {BRAND.name} est née d&apos;une envie simple : proposer des vêtements qui célèbrent le savoir-faire congolais tout en restant modernes et faciles à porter.</p>
            <p className="rise" data-sd="">Le nom « Louata » évoque la lumière naissante en téké. Chaque pièce est pensée pour faire rayonner celle ou celui qui la porte — au bureau, en ville ou lors d&apos;une cérémonie.</p>
            <p className="rise" data-sd="">{BRAND.name} confectionne du prêt-à-porter et du sur-mesure, avec une attention particulière aux finitions et à la personnalité de chaque client.</p>
            <div className="cta" style={{ marginTop: "1.2rem" }}>
              <a href={WA_LINK} target="_blank" rel="noopener" className="btn btn-light">Parler à l&apos;atelier</a>
            </div>
          </div>
        </div>
      </section>
      <section>
        <div className="wrap">
          <div className="sec-head" data-sd=""><div><p className="eyebrow">Collections</p><h2>Les univers {BRAND.name}</h2></div><Link href="/boutique" className="more">Toute la boutique →</Link></div>
          <div className="colls">
            {COLLECTIONS.map(c => (
              <Link key={c.slug} href={`/boutique?c=${c.slug}`} className="coll rise" data-sd="">
                <h3>{c.name}</h3><p>{c.desc}</p>
                <small>{PRODUCTS.filter(p => p.coll === c.slug).length} pièce(s) →</small>
              </Link>
            ))}
          </div>
          <p style={{ marginTop: "1.5rem" }}>
            <Link href="/sur-mesure" className="more">Sur-mesure, cérémonie & retouches — les services de l&apos;atelier →</Link>
          </p>
        </div>
      </section>
    </>
  );
}
