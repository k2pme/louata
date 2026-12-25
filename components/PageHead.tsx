import Link from "next/link";
import ProgressiveImage from "./ProgressiveImage";

export default function PageHead({ eyebrow, title, lead, crumbs, compact }: { eyebrow: string; title: string; lead?: React.ReactNode; crumbs?: [string, string][]; compact?: boolean }) {
  return (
    <section className={`page-head${compact ? " compact" : ""}`} data-sd="">
      <div className="wrap">
        <nav className="crumbs" aria-label="Fil d'Ariane">
          <Link href="/">Accueil</Link>
          {crumbs?.map(([h, l]) => <span key={h}>/ <Link href={h}>{l}</Link></span>)}
          <span aria-current="page">/ {title}</span>
        </nav>
        <p className="eyebrow">{eyebrow}</p>
        <h1>{title}</h1>
        {lead && <p className="lead">{lead}</p>}
      </div>
      <span className="ghost" aria-hidden="true"><ProgressiveImage src="/brand/logo-louata-mot-clair.png" alt="" width={908} height={272} sizes="(max-width:960px) 34vw, 380px" /></span>
    </section>
  );
}
