import type { Metadata } from "next";
import Link from "next/link";
import EventCard from "@/components/EventCard";
import PageHead from "@/components/PageHead";
import SocialGrid from "@/components/SocialGrid";
import { BRAND, EVENTS } from "@/lib/data";
import { SOCIAL_POSTS } from "@/lib/social";

export const metadata: Metadata = {
  title: "Journal",
  description: `Toute l'actualité de ${BRAND.name} : collections, ateliers, événements et coulisses — ${SOCIAL_POSTS.length} publications officielles.`,
};

export default function Journal() {
  const last = SOCIAL_POSTS[0];
  return (
    <>
      <PageHead
        eyebrow={`${SOCIAL_POSTS.length} publications`}
        title="Journal"
        lead={`Collections, ateliers, événements et coulisses : retrouvez les dernières actualités de ${BRAND.name}, reprises de son compte Instagram officiel.`}
      />

      <section className="events" style={{ paddingTop: "1rem" }}>
        <div className="wrap">
          <div className="sec-head" data-sd="">
            <div><p className="eyebrow">Rendez-vous</p><h2>Les événements LOUATA</h2></div>
            <Link href="/evenements" className="more">Tous les événements →</Link>
          </div>
          <div className="ev-grid">
            {EVENTS.map(e => <EventCard key={e.slug} e={e} />)}
          </div>
        </div>
      </section>

      <section style={{ paddingTop: "4rem" }}>
        <div className="wrap">
          <div className="sec-head" data-sd="">
            <div><p className="eyebrow">Instagram {BRAND.instagramHandle}</p><h2>Dernières publications</h2></div>
            <a href={BRAND.instagram} target="_blank" rel="noopener" className="more">Suivre sur Instagram →</a>
          </div>
          <SocialGrid />
          <p style={{ marginTop: "2rem", color: "var(--muted)", fontSize: ".85rem" }}>
            Publication la plus récente : {new Date(last.date + "T12:00:00").toLocaleDateString("fr-FR", { day: "numeric", month: "long", year: "numeric" })}.
          </p>
        </div>
      </section>
    </>
  );
}
