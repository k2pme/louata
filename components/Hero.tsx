"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { BRAND, CONJ, FEATURED, HERO_SLIDES, WA_LINK, collectionBySlug, productBySlug } from "@/lib/data";
import { useStore } from "./Store";

const reduced = () => typeof window !== "undefined" && matchMedia("(prefers-reduced-motion: reduce)").matches;

function Slides() {
  const [i, setI] = useState(0);
  useEffect(() => {
    if (reduced() || HERO_SLIDES.length < 2) return;
    const t = setInterval(() => setI(x => (x + 1) % HERO_SLIDES.length), 3800);
    return () => clearInterval(t);
  }, []);
  const [, label] = HERO_SLIDES[i] ?? HERO_SLIDES[0];
  return (
    <figure className="ph ph-main slides" aria-label={`Univers ${BRAND.name}`}>
      {HERO_SLIDES.map(([s, t], j) => <Image key={s + j} src={s} alt={t} fill sizes="(max-width:960px) 100vw, 700px" priority={j === 0} className={j === i ? "on" : undefined} />)}
      <figcaption>{label}</figcaption>
    </figure>
  );
}

function SideSlides() {
  const pics = HERO_SLIDES.slice(1, 5);
  const [i, setI] = useState(0);
  useEffect(() => {
    if (reduced() || pics.length < 2) return;
    const t = setInterval(() => setI(x => (x + 1) % pics.length), 3200);
    return () => clearInterval(t);
  }, [pics.length]);
  if (!pics.length) return null;
  return (
    <figure className="ph ph-side slides" aria-label="Créations LOUATA">
      {pics.map(([src, t], j) => <Image key={src + j} src={src} alt={t} fill sizes="(max-width:960px) 40vw, 260px" className={j === i ? "on" : undefined} />)}
      <figcaption>{pics[i][1]}</figcaption>
    </figure>
  );
}

function FeaturedCard() {
  const { fmt } = useStore();
  const [i, setI] = useState(0);
  const [fade, setFade] = useState(false);
  useEffect(() => {
    if (reduced() || FEATURED.length < 2) return;
    let t2: ReturnType<typeof setTimeout>;
    const t = setInterval(() => { setFade(true); t2 = setTimeout(() => { setI(x => (x + 1) % FEATURED.length); setFade(false); }, 380); }, 5000);
    return () => { clearInterval(t); clearTimeout(t2); };
  }, []);
  const p = productBySlug(FEATURED[i]);
  if (!p) return null;
  return (
    <Link href={`/boutique/${p.slug}`} className={`pcard${fade ? " fade" : ""}`} aria-label={`Voir : ${p.name}`}>
      <Image src={p.images[0]} alt="" width={84} height={84} />
      <div><small>{collectionBySlug(p.coll)?.name}</small><b>{p.name}</b><span>{fmt(p.price)}</span></div>
    </Link>
  );
}

function Conjugation() {
  const [i, setI] = useState(0);
  useEffect(() => {
    if (reduced()) return;
    const t = setInterval(() => setI(x => (x + 1) % CONJ.length), 1800);
    return () => clearInterval(t);
  }, []);
  return (
    <p className="conj" aria-label="Je rayonne, tu rayonnes, elle rayonne, nous rayonnons, vous rayonnez, ils rayonnent">
      <span key={"p" + i} className={`pr${i ? " swap" : ""}`}>{CONJ[i][0]}</span>
      <span key={"v" + i} className={`vb${i ? " swap" : ""}`}>{CONJ[i][1]}</span>
    </p>
  );
}

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const hero = ref.current!;
    if (reduced() || !matchMedia("(hover: hover)").matches) return;
    const move = (e: PointerEvent) => {
      const r = hero.getBoundingClientRect();
      hero.style.setProperty("--px", ((e.clientX - r.left) / r.width - .5).toFixed(3));
      hero.style.setProperty("--py", ((e.clientY - r.top) / r.height - .5).toFixed(3));
    };
    hero.addEventListener("pointermove", move);
    return () => hero.removeEventListener("pointermove", move);
  }, []);

  return (
    <>
    <section className="hero" ref={ref}>
      <div className="wrap hero-in">
        <div className="hero-copy">
          <p className="kicker">{BRAND.city} — depuis {BRAND.founded}</p>
          <h1 className="hero-logo" aria-label={`${BRAND.name} — ${BRAND.promise}`}>
            <Image src="/brand/logo-louata-mot-clair.png" alt={BRAND.name} width={908} height={272} priority sizes="(max-width:960px) 80vw, 520px" />
          </h1>
          <p className="hero-promise">{BRAND.promise}</p>
          <p className="hero-lead">Depuis {BRAND.founded}, la maison {BRAND.name} habille celles et ceux qui veulent porter local avec élégance : des pièces modernes, confectionnées à la main à {BRAND.city}.</p>
          <Conjugation />
          <p className="slogan">« {BRAND.slogan} »</p>
          <div className="cta">
            <Link href="/boutique" className="btn btn-light">Découvrir la collection →</Link>
            <a href={WA_LINK} target="_blank" rel="noopener" className="btn btn-ghost">Commander sur WhatsApp</a>
          </div>
          <ul className="hero-tags" aria-label="Savoir-faire LOUATA">
            <li>100% Made in Congo</li>
            <li>Prêt-à-porter</li>
            <li>Sur-mesure</li>
          </ul>
        </div>
        <div className="collage">
          <Slides />
          <SideSlides />
          <FeaturedCard />
          <div className="seal" aria-hidden="true">
            <svg className="ring" viewBox="0 0 200 200">
              <defs><path id="circ" d="M100,100 m-78,0 a78,78 0 1,1 156,0 a78,78 0 1,1 -156,0" /></defs>
              <circle cx="100" cy="100" r="98" fill="#f1e6d6" />
              <text style={{ fontFamily: "var(--sans)" }} fontSize="13.5" fontWeight="700" letterSpacing="3.2" fill="#945534"><textPath href="#circ">LOUATA • MADE IN CONGO • BRAZZAVILLE • </textPath></text>
            </svg>
            <div className="ic"><span className="seal-star">✦</span></div>
          </div>
        </div>
      </div>
    </section>
    <div className="brand-strip" aria-label="La maison LOUATA en chiffres">
      <div className="wrap brand-strip-grid">
        <div><b>2019</b><span>Année de création</span></div>
        <div><b>100%</b><span>Confection congolaise</span></div>
        <div><b>2</b><span>Prêt-à-porter & sur-mesure</span></div>
        <div><b>242</b><span>Brazzaville, Congo</span></div>
      </div>
    </div>
    </>
  );
}
