import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import EventGallery from "@/components/EventGallery";
import ProgressiveImage from "@/components/ProgressiveImage";
import { BRAND, EVENTS, eventBySlug } from "@/lib/data";

export function generateStaticParams() {
  return EVENTS.map(e => ({ slug: e.slug }));
}

export async function generateMetadata({ params }: PageProps<"/evenements/[slug]">): Promise<Metadata> {
  const e = eventBySlug((await params).slug);
  if (!e) return {};
  return { title: e.name, description: e.desc, openGraph: { title: `${e.name} — ${BRAND.name}`, description: e.desc, images: [e.cover.type === "img" ? e.cover.src : e.cover.poster ?? ""] } };
}

export default async function EvenementPage({ params }: PageProps<"/evenements/[slug]">) {
  const e = eventBySlug((await params).slug);
  if (!e) notFound();

  return (
    <>
      <header className="evd-hero">
        {e.cover.type === "img"
          ? <ProgressiveImage src={e.cover.src} alt="" fill preload loading="eager" fetchPriority="high" sizes="100vw" style={{ objectFit: "cover" }} />
          : <video src={e.cover.src} poster={e.cover.poster} muted loop playsInline autoPlay preload="metadata" aria-hidden="true" />}
        <div className="wrap">
          <nav className="crumbs" aria-label="Fil d'Ariane">
            <Link href="/">Accueil</Link><span>/</span><Link href="/journal">Journal</Link><span>/</span><Link href="/evenements">Événements</Link>
          </nav>
          <p className="eyebrow" style={{ color: "var(--gold)" }}>{e.date}</p>
          <h1>{e.name}</h1>
          <div className="evd-meta">
            {e.place && <span>{e.place}</span>}
            <span>{e.media.length} média{e.media.length > 1 ? "s" : ""}</span>
          </div>
          <p style={{ marginTop: "1rem" }}>{e.long}</p>
        </div>
      </header>

      <section>
        <div className="wrap">
          <nav className="crumbs" aria-label="Fil d'Ariane">
            <Link href="/journal">← Retour au journal</Link>
          </nav>
          <EventGallery media={e.media} name={e.name} />
          {e.products.length > 0 && (
            <p style={{ marginTop: "2rem" }}>
              <Link href="/boutique" className="more">Découvrir les pièces LOUATA →</Link>
            </p>
          )}
        </div>
      </section>
    </>
  );
}
