import Link from "next/link";

export default function NotFound() {
  return (
    <section className="nf">
      <div>
        <h1>404</h1>
        <p style={{ color: "var(--muted)", margin: "1rem 0 2rem" }}>Cette page s&apos;est perdue en route.</p>
        <Link href="/boutique" className="btn btn-dark">Retour à la boutique</Link>
      </div>
    </section>
  );
}
