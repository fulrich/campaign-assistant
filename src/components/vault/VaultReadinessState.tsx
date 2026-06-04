export type VaultReadinessKind = 'not-configured' | 'ready' | 'warning' | 'error';

const readinessCopy: Record<VaultReadinessKind, { title: string; detail: string; tone?: 'warn' }> = {
  'not-configured': {
    title: 'No vault configured yet',
    detail: 'The planner will not build context packs or generate prep until a local vault root is configured and scanned.',
    tone: 'warn',
  },
  ready: {
    title: 'Vault ready',
    detail: 'The configured vault can be scanned for source-backed context.',
  },
  warning: {
    title: 'Vault needs review',
    detail: 'The configured vault can be scanned, but some files or links need DM review.',
    tone: 'warn',
  },
  error: {
    title: 'Vault unavailable',
    detail: 'The configured vault cannot be read. Check the local configuration and filesystem permissions.',
    tone: 'warn',
  },
};

export function VaultReadinessState({ state }: { state: VaultReadinessKind }) {
  const copy = readinessCopy[state];

  return (
    <section className="card" aria-labelledby="vault-readiness-title">
      <h2 id="vault-readiness-title">{copy.title}</h2>
      <ul className="status-list">
        <li>
          <span className={`status-dot ${copy.tone === 'warn' ? 'warn' : ''}`} aria-hidden="true" />
          <span>{copy.detail}</span>
        </li>
        <li>
          <span className="status-dot" aria-hidden="true" />
          <span>Vault paths and source citations will be redacted for UI/API responses.</span>
        </li>
        <li>
          <span className="status-dot" aria-hidden="true" />
          <span>Source vault writes remain out of scope for the MVP.</span>
        </li>
      </ul>
    </section>
  );
}
