export interface LocalRequestInput {
  method: string;
  host?: string | null;
  origin?: string | null;
  expectedOrigin?: string;
}

export interface LocalRequestDecision {
  allowed: boolean;
  reason?: 'missing-host' | 'non-loopback-host' | 'unsafe-get' | 'origin-mismatch';
}

const LOOPBACK_HOSTS = new Set(['localhost', '127.0.0.1', '[::1]', '::1']);

export function isLoopbackHost(hostHeader: string | null | undefined): boolean {
  if (!hostHeader) return false;
  const host = hostHeader.split(':')[0]?.toLowerCase();
  return LOOPBACK_HOSTS.has(host);
}

export function protectsPrivateMutation(input: LocalRequestInput): LocalRequestDecision {
  if (!input.host) return { allowed: false, reason: 'missing-host' };
  if (!isLoopbackHost(input.host)) return { allowed: false, reason: 'non-loopback-host' };

  if (input.method.toUpperCase() === 'GET') {
    return { allowed: false, reason: 'unsafe-get' };
  }

  if (input.origin && input.expectedOrigin && input.origin !== input.expectedOrigin) {
    return { allowed: false, reason: 'origin-mismatch' };
  }

  return { allowed: true };
}
