import { describe, expect, it } from 'vitest';
import { isLoopbackHost, protectsPrivateMutation } from '@/lib/security/local-route-policy';

describe('local route policy', () => {
  it('accepts loopback hosts', () => {
    expect(isLoopbackHost('127.0.0.1:3000')).toBe(true);
    expect(isLoopbackHost('localhost:3000')).toBe(true);
  });

  it('rejects non-loopback hosts for private mutations', () => {
    expect(protectsPrivateMutation({ method: 'POST', host: 'campaign.local:3000' })).toEqual({
      allowed: false,
      reason: 'non-loopback-host',
    });
  });

  it('rejects side-effecting GET route shapes', () => {
    expect(protectsPrivateMutation({ method: 'GET', host: '127.0.0.1:3000' })).toEqual({
      allowed: false,
      reason: 'unsafe-get',
    });
  });

  it('rejects mismatched origins when an expected origin is known', () => {
    expect(protectsPrivateMutation({
      method: 'POST',
      host: '127.0.0.1:3000',
      origin: 'https://evil.example',
      expectedOrigin: 'http://127.0.0.1:3000',
    })).toEqual({ allowed: false, reason: 'origin-mismatch' });
  });
});
