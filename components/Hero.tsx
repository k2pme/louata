"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { BRAND, CONJ, FEATURED, HERO_SLIDES, WA_LINK, collectionBySlug, productBySlug } from "@/lib/data";
import NkIcon from "./NkIcon";
import { useStore } from "./Store";

const reduced = () => typeof window !== "undefined" && matchMedia("(prefers-reduced-motion: reduce)").matches;

function Slides() {
  const [i, setI] = useState(0);
  useEffect(() => {
    if (reduced() || HERO_SLIDES.length < 2) return;
    const t = setInterval(() => setI(x => (x + 1) % HERO_SLIDES.length), 3800);
    return () => clearInterval(t);
  }, []);
  const [src, label] = HERO_SLIDES[i] ?? HERO_SLIDES[0];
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
    <p className="conj">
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
    <section className="hero" ref={ref}>
      <div className="wrap hero-in">
        <div>
          <p className="kicker">{BRAND.city} — depuis {BRAND.founded}</p>
          <h1 className="wordmark" aria-label={BRAND.name}>
            <span aria-hidden="true">{BRAND.name.split("").map((l, i) => <span key={i} className="ch" style={{ animationDelay: `${.1 + i * .06}s` }}>{l}</span>)}</span>
          </h1>
          <p className="sub">Made in Congo</p>
          <Conjugation />
          <p className="slogan">« {BRAND.slogan} »</p>
          <div className="cta">
            <Link href="/boutique" className="btn btn-light">Découvrir la collection →</Link>
            <a href={WA_LINK} target="_blank" rel="noopener" className="btn btn-ghost">Commander sur WhatsApp</a>
          </div>
        </div>
        <div className="collage">
          <Slides />
          <SideSlides />
          <FeaturedCard />
          <div className="seal" aria-hidden="true">
            <svg className="ring" viewBox="0 0 200 200">
              <defs><path id="circ" d="M100,100 m-78,0 a78,78 0 1,1 156,0 a78,78 0 1,1 -156,0" /></defs>
              <circle cx="100" cy="100" r="98" fill="#f7f3ec" />
              <text style={{ fontFamily: "var(--sans)" }} fontSize="13.5" fontWeight="700" letterSpacing="3.2" fill="#0b0a09"><textPath href="#circ">LOUATA • MADE IN CONGO • BRAZZAVILLE • </textPath></text>
            </svg>
            <div className="ic"><NkIcon size={30} /></div>
          </div>
        </div>
      </div>
    </section>
  );
}
