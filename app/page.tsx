import Link from "next/link";
import Info from "@/components/Info";
import Marquee from "@/components/Marquee";
import ProductCard from "@/components/ProductCard";
import ProgressiveImage from "@/components/ProgressiveImage";
import SocialHighlights from "@/components/SocialHighlights";
import Words from "@/components/Words";
import Hero from "@/components/Hero";
import { BRAND, LOOKBOOK, PRODUCTS, WA_LINK, productBySlug } from "@/lib/data";

const PICKS = ["robe-signature", "ensemble-tailleur", "robe-pagne-moderne", "jupe-taille-haute", "ensemble-deux-pieces", "chemise-homme", "ensemble-homme", "accessoire-tissu"];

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
            <p className="eyebrow">La maison {BRAND.name}</p>
            <ProgressiveImage src="/brand/logo-louata-mot-clair.png" alt={`${BRAND.name} — ${BRAND.promise}`} width={908} height={272} sizes="190px" className="man-logo" />
            <Words text="« Montrer que l'on peut porter local sans sacrifier l'élégance. »" />
            <p style={{ marginTop: "1.2rem", color: "var(--cream)", maxWidth: "32rem" }}>{BRAND.name} mêle tradition africaine et modernité pour des tenues qui sortent de l&apos;ordinaire — faites pour se sentir bien, au travail comme en cérémonie.</p>
            <p style={{ marginTop: ".8rem", color: "var(--gold)", fontFamily: "var(--serif)", fontStyle: "italic", fontSize: "1.15rem" }}>{BRAND.promise}</p>
            <div className="man-pillars">
              <div><b>Savoir-faire</b><span>Confectionné à la main à Brazzaville</span></div>
              <div><b>Identité</b><span>Tradition africaine & coupes modernes</span></div>
              <div><b>Sur-mesure</b><span>Du croquis à la dernière couture</span></div>
            </div>
            <Link href="/marque" className="more rise" data-sd="" style={{ marginTop: "2rem", color: "var(--gold)" }}>Découvrir l&apos;histoire →</Link>
          </div>
          <figure className="photo-fig" data-sd="" style={{ aspectRatio: "4/5", maxHeight: 480 }}>
            <ProgressiveImage src="/photos/louata/fondatrice.jpg" alt={`${BRAND.founder}, fondatrice de ${BRAND.name}`} fill sizes="(max-width:960px) 100vw, 560px" />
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
              <Link key={g.src} href="/lookbook" aria-label={`Lookbook : ${g.g}`}>
                <ProgressiveImage src={g.src} alt={g.g} fill sizes="(max-width:560px) 30vw, (max-width:960px) 33vw, 190px" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="elikia">
        <div className="wrap eli-grid">
          <div className="eli-art" data-sd="" style={{ position: "relative" }}>
            <ProgressiveImage src="/photos/louata/officiel/robe-perles-2.jpg" alt="Tenue sur-mesure LOUATA" fill sizes="(max-width:960px) 100vw, 560px" style={{ objectFit: "cover", objectPosition: "50% 30%" }} />
          </div>
          <div className="rise" data-sd="">
            <ProgressiveImage src="/brand/logo-louata-mot-terracotta.png" alt="" width={908} height={272} sizes="155px" className="eli-logo" />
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

      <section className="home-journal">
        <div className="wrap">
          <div className="sec-head" data-sd="">
            <div><p className="eyebrow">Journal — {BRAND.instagramHandle}</p><h2>L&apos;actualité de la maison</h2></div>
            <Link href="/journal" className="more">Tout le journal →</Link>
          </div>
          <SocialHighlights ids={["DgaVyyljX18", "De20DypiBj4", "DXcd8Bfjfx6", "DHgb1TSq6yH"]} />
        </div>
      </section>

      <Info />

      <section className="brand-cta">
        <div className="wrap brand-cta-in">
          <ProgressiveImage src="/brand/logo-louata-clair.png" alt={`${BRAND.name} — ${BRAND.promise}`} width={916} height={344} sizes="(max-width:560px) 82vw, 380px" />
          <h2>Portez la lumière {BRAND.name}.</h2>
          <p>Prêt-à-porter, sur-mesure et retouches — à l&apos;atelier à {BRAND.city} ou directement sur WhatsApp.</p>
          <div className="cta">
            <a href={WA_LINK} target="_blank" rel="noopener" className="btn btn-light">Commander sur WhatsApp</a>
            <Link href="/boutique" className="btn btn-ghost">Explorer la boutique →</Link>
          </div>
          <small>{BRAND.address} · {BRAND.atelier}</small>
        </div>
      </section>
    </>
  );
}
