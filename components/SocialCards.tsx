import ProgressiveImage from "./ProgressiveImage";
import type { SocialPost } from "@/lib/social";

export const fmtSocialDate = (iso: string) =>
  new Date(iso + "T12:00:00").toLocaleDateString("fr-FR", { day: "numeric", month: "long", year: "numeric" });

/** Grille de publications Instagram, sans état client (utilisable côté serveur ou dans un filtre client). */
export default function SocialCards({ posts }: { posts: SocialPost[] }) {
  return (
    <div className="social-grid">
      {posts.map(p => (
        <article key={p.id} className="social-card" data-sd="">
          <a href={p.url} target="_blank" rel="noopener noreferrer" aria-label={`Voir sur Instagram : ${p.title}`}>
            <div className="sc-visual">
              <ProgressiveImage src={p.cover} alt={p.title} fill sizes="(max-width:600px) 100vw, (max-width:960px) 50vw, 300px" />
              <span className="sc-type">{p.type === "reel" ? "Reel" : p.type === "carrousel" ? "Carrousel" : "Photo"}</span>
            </div>
            <div className="sc-body">
              <div className="sc-meta"><span>{fmtSocialDate(p.date)}</span><span>{p.category}</span></div>
              <h3>{p.title}</h3>
              {p.caption && <p>{p.caption}</p>}
              <small>Voir la publication Instagram →</small>
            </div>
          </a>
        </article>
      ))}
    </div>
  );
}
