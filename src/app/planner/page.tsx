import { VaultPathSetup } from '@/components/vault/VaultPathSetup';
import { VaultReadinessState } from '@/components/vault/VaultReadinessState';

export default function PlannerPage() {
  return (
    <main className="page-shell">
      <section className="hero" aria-labelledby="planner-title">
        <p className="eyebrow">Local MVP</p>
        <h1 id="planner-title">Session planner</h1>
        <p className="lede">
          Start by connecting a local campaign vault. Vault scanning is server-side and read-only; generated session drafts will live outside the source vault.
        </p>
      </section>

      <VaultPathSetup />
      <VaultReadinessState state="not-configured" />
    </main>
  );
}
