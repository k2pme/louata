"use client";

import { useMemo, useState } from "react";
import { SOCIAL_CATEGORIES, SOCIAL_POSTS } from "@/lib/social";
import SocialCards from "./SocialCards";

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
      <SocialCards posts={list} />
    </>
  );
}
