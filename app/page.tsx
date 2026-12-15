import Image from "next/image";
import Link from "next/link";
import Hero from "@/components/Hero";
import Info from "@/components/Info";
import Marquee from "@/components/Marquee";
import ProductCard from "@/components/ProductCard";
import Words from "@/components/Words";
import { BRAND, LOOKBOOK, PRODUCTS, WA_LINK, productBySlug } from "@/lib/data";

const PICKS = ["robe-signature", "ensemble-tailleur", "robe-pagne-moderne", "chemise-homme", "ensemble-deux-pieces", "ensemble-homme", "tenue-sur-mesure", "accessoire-tissu"];

export default function Home() {
  return (
    <>
      <Hero />
      <Marquee />

      <section>
        <div className="wrap">
          <div className="sec-head" data-sd="">
            <div><p className="eyebrow">Collection — {PRODUCTS.length} pièces</p><h2>Les pièces phares</h2></div>
            <Link href="/boutique" className="more">Voir toute la collection →</Link>
          </div>
          <div className="grid">{PICKS.map((s, i) => { const p = productBySlug(s); return p ? <ProductCard key={s} p={p} i={i} /> : null; })}</div>
        </div>
      </section>

      <section className="manifesto">
        <div className="wrap man-grid">
          <div>
            <p className="eyebrow">La marque</p>
            <Words text="« Montrer que l'on peut porter local sans sacrifier l'élégance. »" style={{ marginTop: "1rem" }} />
            <p style={{ marginTop: "1.2rem", color: "#d7cbb9", maxWidth: "32rem" }}>{BRAND.name} mêle tradition africaine et modernité pour des tenues qui sortent de l&apos;ordinaire — faites pour se sentir bien, au travail comme en cérémonie.</p>
            <Link href="/marque" className="more rise" data-sd="" style={{ marginTop: "2rem", color: "var(--gold)" }}>Découvrir l&apos;histoire →</Link>
          </div>
          <figure className="photo-fig" data-sd="" style={{ aspectRatio: "4/5", maxHeight: 480 }}>
            <Image src="/photos/louata/fondatrice.jpg" alt={`${BRAND.founder}, fondatrice de ${BRAND.name}`} fill sizes="(max-width:960px) 100vw, 560px" />
            <figcaption>{BRAND.founder} — fondatrice</figcaption>
          </figure>
        </div>
      </section>

      <section className="lookbook">
        <div className="wrap">
          <div className="sec-head" data-sd="">
            <div><p className="eyebrow">Lookbook</p><h2>{BRAND.name} en images</h2></div>
            <Link href="/lookbook" className="more">Ouvrir le lookbook →</Link>
          </div>
          <div className="strip" data-sd="">
            {[1, 2, 4, 5, 6, 8].map(i => LOOKBOOK[i]).filter(Boolean).map(g => (
              <Link key={g.src} href="/lookbook" aria-label={`Lookbook : ${g.g}`}><Image src={g.src} alt={g.g} fill sizes="(max-width:960px) 33vw, 190px" /></Link>
            ))}
          </div>
        </div>
      </section>

      <section className="elikia">
        <div className="wrap eli-grid">
          <div className="eli-art" data-sd="" style={{ position: "relative" }}><Image src="/photos/louata/sur-mesure.jpg" alt="Tenue sur-mesure LOUATA" fill sizes="(max-width:960px) 100vw, 560px" style={{ objectFit: "cover", objectPosition: "50% 30%" }} /></div>
          <div className="rise" data-sd="">
            <p className="eyebrow">Service atelier</p>
            <h2>Votre tenue, <em>sur-mesure</em></h2>
            <p style={{ marginTop: "1rem", color: "var(--ink-2)" }}>Une idée, un tissu, un événement ? On conçoit la pièce qui vous ressemble — prise de mesures, confection, retouches.</p>
            <div className="cta" style={{ marginTop: "1.4rem" }}>
              <a href={WA_LINK} target="_blank" rel="noopener" className="btn btn-dark">Prendre rendez-vous</a>
              <Link href="/sur-mesure" className="btn btn-line">Comment ça marche</Link>
            </div>
          </div>
        </div>
      </section>

      <Info />
    </>
  );
}
