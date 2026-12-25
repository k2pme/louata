"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import type { NkEvent } from "@/lib/data";
import ProgressiveImage from "./ProgressiveImage";

/** Carte événement : la vidéo de couverture joue quand elle est visible. */
export default function EventCard({ e }: { e: NkEvent }) {
  const v = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const el = v.current; if (!el) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(([x]) => { if (x.isIntersecting) el.play().catch(() => {}); else el.pause(); }, { threshold: .3 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  const photos = e.media.filter(m => m.type === "img").length, vids = e.media.length - photos;
  return (
    <Link href={`/evenements/${e.slug}`} className="ev" data-sd="">
      {e.cover.type === "video"
        ? <video ref={v} src={e.cover.src} poster={e.cover.poster} muted loop playsInline preload="metadata" aria-hidden="true" />
        : <ProgressiveImage src={e.cover.src} alt="" fill sizes="(max-width:960px) 100vw, 50vw" />}
      <div className="ev-body">
        <span className="ev-date">{e.date}</span>
        <h3>{e.name}</h3>
        {e.place && <small>{e.place}</small>}
        <p>{e.desc}</p>
        <small>{photos} photo(s){vids ? ` · ${vids} vidéo(s)` : ""} →</small>
      </div>
    </Link>
  );
}
