"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { BRAND, CONJ, FEATURED, HERO_SIDE_SLIDES, HERO_SLIDES, WA_LINK, collectionBySlug, productBySlug } from "@/lib/data";
import { useFinePointer, useInView, usePageVisible, useReducedMotion, useSlideshow } from "@/lib/motion";
import ProgressiveImage from "./ProgressiveImage";
import { useStore } from "./Store";

const HERO_IMAGES = new Set(HERO_SLIDES.map(([src]) => src));
const featuredThumb = (images: string[]) => images.find(src => !HERO_IMAGES.has(src)) ?? images[0];

/** Indices à monter : actif, précédent (pendant le fondu) et suivant (préchargé). */
function slideIndices(i: number, prev: number | null, next: number | null, length: number) {
  const out = [i];
  if (prev !== null && prev !== i) out.push(prev);
  if (next !== null && next !== i && next !== prev) out.push(next);
  return out.filter(n => n >= 0 && n < length);
}

function Slides() {
  const reduced = useReducedMotion();
  const pageVisible = usePageVisible();
  const [ref, inView] = useInView<HTMLElement>("100px 0px");
  const [armed, setArmed] = useState(false);

  useEffect(() => {
    if (reduced) return;
    const t = window.setTimeout(() => setArmed(true), 700);
    return () => window.clearTimeout(t);
  }, [reduced]);

  const active = armed && inView && pageVisible && !reduced;
  const { i, prev } = useSlideshow(HERO_SLIDES.length, 3800, active);
  const next = armed && !reduced ? (i + 1) % HERO_SLIDES.length : null;
  const indices = slideIndices(i, prev, next, HERO_SLIDES.length);
  const [, label] = HERO_SLIDES[i] ?? HERO_SLIDES[0];

  return (
    <figure ref={ref} className="ph ph-main slides" aria-label={`Univers ${BRAND.name}`}>
      {indices.map(j => {
        const [src, text] = HERO_SLIDES[j];
        const on = j === i;
        const first = j === 0;
        return (
          <ProgressiveImage key={src} src={src} alt={on ? text : ""} aria-hidden={on ? undefined : true} fill
            sizes="(max-width:960px) 68vw, 400px" preload={first} loading={first ? "eager" : undefined}
            fetchPriority={first ? "high" : on ? undefined : "low"} className={on ? "on" : undefined} />
        );
      })}
      <figcaption>{label}</figcaption>
    </figure>
  );
}

function SideSlides() {
  const reduced = useReducedMotion();
  const pageVisible = usePageVisible();
  const [ref, inView] = useInView<HTMLElement>("100px 0px");
  const [armed, setArmed] = useState(false);

  useEffect(() => {
    if (reduced) return;
    const t = window.setTimeout(() => setArmed(true), 900);
    return () => window.clearTimeout(t);
  }, [reduced]);

  const active = armed && inView && pageVisible && !reduced;
  const { i, prev } = useSlideshow(HERO_SIDE_SLIDES.length, 3200, active);
  const next = armed && !reduced ? (i + 1) % HERO_SIDE_SLIDES.length : null;
  const indices = slideIndices(i, prev, next, HERO_SIDE_SLIDES.length);
  const [, label] = HERO_SIDE_SLIDES[i] ?? HERO_SIDE_SLIDES[0];

  return (
    <figure ref={ref} className="ph ph-side slides" aria-label="Créations LOUATA">
      {indices.map(j => {
        const [src, text] = HERO_SIDE_SLIDES[j];
        const on = j === i;
        const first = j === 0;
        return (
          <ProgressiveImage key={src} src={src} alt={on ? text : ""} aria-hidden={on ? undefined : true} fill
            sizes="(max-width:560px) 37vw, (max-width:960px) 34vw, 220px" loading={first ? "eager" : undefined}
            fetchPriority={first ? undefined : on ? undefined : "low"} className={on ? "on" : undefined} />
        );
      })}
      <figcaption>{label}</figcaption>
    </figure>
  );
}

function FeaturedCard() {
  const { fmt } = useStore();
  const reduced = useReducedMotion();
  const pageVisible = usePageVisible();
  const [ref, inView] = useInView<HTMLAnchorElement>("120px 0px");
  const [i, setI] = useState(0);
  const [fade, setFade] = useState(false);
  const active = inView && pageVisible && !reduced && FEATURED.length >= 2;

  useEffect(() => {
    if (!active) return;
    let t2 = 0;
    const t = window.setInterval(() => {
      setFade(true);
      t2 = window.setTimeout(() => { setI(x => (x + 1) % FEATURED.length); setFade(false); }, 380);
    }, 5000);
    return () => { window.clearInterval(t); window.clearTimeout(t2); setFade(false); };
  }, [active]);

  const p = productBySlug(FEATURED[i]);
  if (!p) return null;
  const nextP = productBySlug(FEATURED[(i + 1) % FEATURED.length]);
  const thumb = featuredThumb(p.images);
  return (
    <Link ref={ref} href={`/boutique/${p.slug}`} className={`pcard${fade ? " fade" : ""}`} aria-label={`Voir : ${p.name}`}>
      <ProgressiveImage key={thumb} src={thumb} alt="" width={84} height={84} loading="eager" />
      {nextP && nextP.slug !== p.slug && (
        <ProgressiveImage key={`next-${nextP.slug}`} src={featuredThumb(nextP.images)} alt="" aria-hidden="true"
          width={84} height={84} className="pcard-pre" fetchPriority="low" />
      )}
      <div><small>{collectionBySlug(p.coll)?.name}</small><b>{p.name}</b><span>{fmt(p.price)}</span></div>
    </Link>
  );
}

function Conjugation() {
  const reduced = useReducedMotion();
  const pageVisible = usePageVisible();
  const [ref, inView] = useInView<HTMLParagraphElement>("80px 0px");
  const [i, setI] = useState(0);

  useEffect(() => {
    if (reduced || !inView || !pageVisible) return;
    const t = window.setInterval(() => setI(x => (x + 1) % CONJ.length), 1800);
    return () => window.clearInterval(t);
  }, [reduced, inView, pageVisible]);

  return (
    <p ref={ref} className="conj" aria-label="Je rayonne, tu rayonnes, elle rayonne, nous rayonnons, vous rayonnez, ils rayonnent">
      <span key={"p" + i} className={`pr${i ? " swap" : ""}`}>{CONJ[i][0]}</span>
      <span key={"v" + i} className={`vb${i ? " swap" : ""}`}>{CONJ[i][1]}</span>
    </p>
  );
}

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const finePointer = useFinePointer();

  // Parallaxe du collage : lecture/écriture limitées à une frame, remise à zéro à la sortie.
  useEffect(() => {
    const hero = ref.current;
    if (!hero || reduced || !finePointer) return;
    let raf = 0;
    let x = 0, y = 0;
    let hasPointer = false;
    const apply = () => {
      raf = 0;
      if (!hasPointer) return;
      const r = hero.getBoundingClientRect();
      hero.style.setProperty("--px", ((x - r.left) / r.width - .5).toFixed(3));
      hero.style.setProperty("--py", ((y - r.top) / r.height - .5).toFixed(3));
    };
    const move = (e: PointerEvent) => {
      x = e.clientX; y = e.clientY; hasPointer = true;
      if (!raf) raf = requestAnimationFrame(apply);
    };
    const leave = () => {
      hasPointer = false;
      if (raf) { cancelAnimationFrame(raf); raf = 0; }
      hero.style.setProperty("--px", "0");
      hero.style.setProperty("--py", "0");
    };
    hero.addEventListener("pointermove", move, { passive: true });
    hero.addEventListener("pointerleave", leave);
    return () => {
      if (raf) cancelAnimationFrame(raf);
      hero.removeEventListener("pointermove", move);
      hero.removeEventListener("pointerleave", leave);
      hero.style.setProperty("--px", "0");
      hero.style.setProperty("--py", "0");
    };
  }, [reduced, finePointer]);

  return (
    <>
    <section className="hero" ref={ref}>
      <div className="wrap hero-in">
        <div className="hero-copy">
          <p className="kicker">{BRAND.city} — depuis {BRAND.founded}</p>
          <h1 className="hero-logo" aria-label={`${BRAND.name} — ${BRAND.promise}`}>
            <ProgressiveImage src="/brand/logo-louata-mot-clair.png" alt={BRAND.name} width={908} height={272}
              eager fetchPriority="high" sizes="(max-width:960px) 92vw, 530px" />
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
