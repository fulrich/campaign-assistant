export function VaultPathSetup() {
  return (
    <section className="setup-panel" aria-labelledby="vault-setup-title">
      <div>
        <p className="eyebrow">Step 1</p>
        <h2 id="vault-setup-title">Configure your local vault</h2>
        <p>
          The MVP will use a server-side local configuration for the vault root. Ordinary scan requests will operate only against that configured root rather than accepting arbitrary absolute paths.
        </p>
      </div>

      <form className="setup-form" aria-describedby="vault-setup-help">
        <label htmlFor="vault-path">Vault path</label>
        <div className="path-input-row">
          <input id="vault-path" name="vaultPath" placeholder="/path/to/your/campaign-vault" disabled />
          <button type="button" disabled>Configure after vault API lands</button>
        </div>
        <p id="vault-setup-help">
          U1 intentionally renders the setup shell only. U3 will add the protected configuration/scan route, path containment checks, and readiness state.
        </p>
      </form>
    </section>
  );
}
