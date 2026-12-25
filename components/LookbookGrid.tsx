"use client";

import { useCallback, useMemo, useState } from "react";
import { LOOKBOOK } from "@/lib/data";
import Lightbox, { type LbItem } from "./Lightbox";
import ProgressiveImage from "./ProgressiveImage";

const GROUPS = ["Tout", ...new Set(LOOKBOOK.map(g => g.g))];

/** Lookbook : filtres par série, masonry et visionneuse. */
export default function LookbookGrid({ limit }: { limit?: number }) {
  const [g, setG] = useState("Tout");
  const [open, setOpen] = useState<number | null>(null);
  const list = useMemo(() => {
    if (g !== "Tout") return LOOKBOOK.filter(x => x.g === g);
    // « Tout » : on alterne les séries pour varier
    const by = GROUPS.slice(1).map(k => LOOKBOOK.filter(x => x.g === k)), out = [];
    for (let i = 0; by.some(l => l[i]); i++) for (const l of by) if (l[i]) out.push(l[i]);
    return limit ? out.slice(0, limit) : out;
  }, [g, limit]);
  const items: LbItem[] = list.map(x => ({ type: "img", src: x.src, caption: x.g }));
  const close = useCallback(() => setOpen(null), []);

  return (
    <>
      {!limit && (
        <div className="filters" role="group" aria-label="Filtrer le lookbook" style={{ marginBottom: "2rem" }}>
          {GROUPS.map(x => <button key={x} className="chip" aria-pressed={x === g} onClick={() => setG(x)}>{x.split(" — ")[0]}</button>)}
        </div>
      )}
      <div className="masonry">
        {list.map((x, i) => (
          <button key={x.src} data-sd="" onClick={() => setOpen(i)} aria-label={`Agrandir : ${x.g}`}>
            <ProgressiveImage src={x.src} width={x.w} height={x.h} alt={x.g} sizes="(max-width:560px) 50vw, 300px" />
            <span>{x.g}</span>
          </button>
        ))}
      </div>
      <Lightbox items={items} index={open} onClose={close} />
    </>
  );
}
