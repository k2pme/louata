"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import { SOCIAL_CATEGORIES, SOCIAL_POSTS } from "@/lib/social";

const fmtDate = (iso: string) =>
  new Date(iso + "T12:00:00").toLocaleDateString("fr-FR", { day: "numeric", month: "long", year: "numeric" });

export default function SocialGrid({ limit, ids }: { limit?: number; ids?: string[] }) {
  const [cat, setCat] = useState("Tout");
  const list = useMemo(() => {
    if (ids?.length) return ids.map(id => SOCIAL_POSTS.find(p => p.id === id)).filter((p): p is (typeof SOCIAL_POSTS)[number] => Boolean(p));
    const filtered = cat === "Tout" ? SOCIAL_POSTS : SOCIAL_POSTS.filter(p => p.category === cat);
    return limit ? filtered.slice(0, limit) : filtered;
  }, [cat, limit, ids]);

  return (
    <>
      {!limit && !ids?.length && (
        <div className="filters" role="group" aria-label="Filtrer les publications" style={{ marginBottom: "2rem" }}>
          {SOCIAL_CATEGORIES.map(x => (
            <button key={x} className="chip" aria-pressed={x === cat} onClick={() => setCat(x)}>{x}</button>
          ))}
        </div>
      )}
      <div className="social-grid">
        {list.map(p => (
          <article key={p.id} className="social-card" data-sd="">
            <a href={p.url} target="_blank" rel="noopener noreferrer" aria-label={`Voir sur Instagram : ${p.title}`}>
              <div className="sc-visual">
                <Image src={p.cover} alt={p.title} fill sizes="(max-width:600px) 100vw, (max-width:960px) 50vw, 300px" />
                <span className="sc-type">{p.type === "reel" ? "Reel" : p.type === "carrousel" ? "Carrousel" : "Photo"}</span>
              </div>
              <div className="sc-body">
                <div className="sc-meta"><span>{fmtDate(p.date)}</span><span>{p.category}</span></div>
                <h3>{p.title}</h3>
                {p.caption && <p>{p.caption}</p>}
                <small>Voir la publication Instagram →</small>
              </div>
            </a>
          </article>
        ))}
      </div>
    </>
  );
}
