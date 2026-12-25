"use client";

import { useCallback, useState } from "react";
import type { Media } from "@/lib/data";
import Lightbox, { type LbItem } from "./Lightbox";
import ProgressiveImage from "./ProgressiveImage";

export default function EventGallery({ media, name }: { media: Media[]; name: string }) {
  const [open, setOpen] = useState<number | null>(null);
  const items: LbItem[] = media.map(m => ({ ...m, caption: name }));
  const close = useCallback(() => setOpen(null), []);
  return (
    <>
      <div className="masonry">
        {media.map((m, i) => (
          <button key={m.src} data-sd="" onClick={() => setOpen(i)} aria-label={`Agrandir le média ${i + 1}`}>
            {m.type === "video"
              ? <><span className="vid">▶ Vidéo</span><video src={m.src} poster={m.poster} muted loop playsInline autoPlay preload="metadata" aria-hidden="true" /></>
              : <ProgressiveImage src={m.src} width={800} height={1000} alt="" sizes="(max-width:560px) 50vw, 380px" style={{ height: "auto" }} />}
            <span>{name}</span>
          </button>
        ))}
      </div>
      <Lightbox items={items} index={open} onClose={close} />
    </>
  );
}
