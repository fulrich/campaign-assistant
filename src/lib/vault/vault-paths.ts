import crypto from 'node:crypto';
import path from 'node:path';

export interface VaultIdentity {
  id: string;
  displayName: string;
}

export function deriveVaultIdentity(canonicalRoot: string): VaultIdentity {
  const displayName = path.basename(canonicalRoot) || 'configured-vault';
  const id = crypto.createHash('sha256').update(canonicalRoot).digest('hex').slice(0, 16);
  return { id, displayName };
}

export function redactVaultPath(canonicalRoot: string, absolutePath: string): string {
  const relative = path.relative(canonicalRoot, absolutePath);
  if (relative === '') return path.basename(canonicalRoot) || 'vault-root';
  if (relative.startsWith('..') || path.isAbsolute(relative)) return '[outside configured vault]';
  return relative.split(path.sep).join('/');
}

export function isPathInsideVault(canonicalRoot: string, candidatePath: string): boolean {
  const relative = path.relative(canonicalRoot, candidatePath);
  return relative === '' || (!relative.startsWith('..') && !path.isAbsolute(relative));
}
