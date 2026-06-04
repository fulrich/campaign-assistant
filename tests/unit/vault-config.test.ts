import { describe, expect, it } from 'vitest';
import path from 'node:path';
import { deriveVaultIdentity, isPathInsideVault, redactVaultPath } from '@/lib/vault/vault-paths';

describe('vault config helpers', () => {
  it('derives a redacted stable vault identity from the canonical root', () => {
    const identity = deriveVaultIdentity('/Users/dm/campaigns/forgotten-shadows');

    expect(identity.displayName).toBe('forgotten-shadows');
    expect(identity.id).toMatch(/^[a-f0-9]{16}$/);
    expect(identity.id).not.toContain('/Users/dm');
  });

  it('redacts absolute host paths into vault-relative citations', () => {
    const root = path.resolve('/Users/dm/campaigns/forgotten-shadows');
    const note = path.join(root, 'sessions', 'session-034.md');

    expect(redactVaultPath(root, note)).toBe('sessions/session-034.md');
  });

  it('does not render outside-vault absolute paths as citations', () => {
    const root = path.resolve('/Users/dm/campaigns/forgotten-shadows');

    expect(redactVaultPath(root, '/Users/dm/.ssh/id_rsa')).toBe('[outside configured vault]');
  });

  it('detects path containment after canonical path resolution is supplied', () => {
    const root = path.resolve('/vault');

    expect(isPathInsideVault(root, path.resolve('/vault/sessions/a.md'))).toBe(true);
    expect(isPathInsideVault(root, path.resolve('/vault-evil/sessions/a.md'))).toBe(false);
  });
});
