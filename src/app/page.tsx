import Link from 'next/link';

export default function HomePage() {
  return (
    <main className="page-shell">
      <section className="hero">
        <p className="eyebrow">Campaign Assistant</p>
        <h1>Build playable sessions from your existing campaign vault.</h1>
        <p className="lede">
          This MVP treats your markdown/Obsidian vault as the source of truth, then asks you to review the context before anything becomes session prep.
        </p>
        <p>
          <Link className="primary-link" href="/planner">Open planner</Link>
        </p>
      </section>
      <section className="card-grid" aria-label="MVP principles">
        <article className="card">
          <h2>Vault-backed</h2>
          <p>Source notes remain read-only. The app keeps draft planning state separate from campaign canon.</p>
        </article>
        <article className="card">
          <h2>Review-first</h2>
          <p>Context packs are inspectable selections with citations, visibility, provenance, and approval scope.</p>
        </article>
        <article className="card">
          <h2>Session-shaped</h2>
          <p>Planning centers on node-based prep and player-perceivable read-aloud, not scripted stories.</p>
        </article>
      </section>
    </main>
  );
}
