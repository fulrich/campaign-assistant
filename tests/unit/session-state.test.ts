import { describe, expect, it } from 'vitest';
import { activeRejectionsForDraft, addRejectionConstraint, canUseContextItem, updateContextReview, type ContextItem, type SessionDraft } from '@/lib/domain/session-state';

function context(overrides: Partial<ContextItem> = {}): ContextItem {
  return {
    id: 'ctx-1',
    draftId: 'draft-a',
    text: 'The lantern has already been seen by the party.',
    provenance: 'grounded',
    visibility: 'dm-only',
    approval: 'approved-for-session',
    audienceSafety: 'needs-review',
    ...overrides,
  };
}

describe('session state eligibility gates', () => {
  it('does not treat approved DM-only context as player-safe', () => {
    const item = context({ visibility: 'dm-only', audienceSafety: 'safe-to-read' });

    expect(canUseContextItem(item, 'direction-generation')).toBe(true);
    expect(canUseContextItem(item, 'read-aloud')).toBe(false);
    expect(canUseContextItem(item, 'player-safe-copy')).toBe(false);
  });

  it('blocks unknown visibility from high-consequence and player-facing gates', () => {
    const item = context({ visibility: 'unknown', audienceSafety: 'safe-to-read' });

    expect(canUseContextItem(item, 'high-consequence-proposal')).toBe(false);
    expect(canUseContextItem(item, 'read-aloud')).toBe(false);
  });

  it('allows provisional material to be player-facing only when visibility and safety allow it', () => {
    const item = context({ provenance: 'provisional', visibility: 'player-known', audienceSafety: 'safe-to-read' });

    expect(canUseContextItem(item, 'read-aloud')).toBe(true);
  });
});

describe('session state reducers', () => {
  it('keeps review updates scoped to the current immutable draft id', () => {
    const draft: SessionDraft = {
      id: 'draft-b',
      vaultId: 'vault-1',
      contextItems: [context({ draftId: 'draft-a' })],
      rejections: [],
    };

    const updated = updateContextReview(draft, 'ctx-1', { approval: 'deferred' });

    expect(updated.contextItems[0]).toMatchObject({ draftId: 'draft-b', approval: 'deferred' });
  });

  it('stores active rejection constraints under the current draft only', () => {
    const draft: SessionDraft = { id: 'draft-a', vaultId: 'vault-1', contextItems: [], rejections: [] };
    const updated = addRejectionConstraint(draft, {
      id: 'rej-1',
      concept: 'repeat the same locked-door clue',
      proposalType: 'node',
      suppression: 'similar',
      active: true,
    });

    expect(activeRejectionsForDraft(updated)).toHaveLength(1);
    expect(activeRejectionsForDraft({ ...updated, id: 'draft-b' })).toHaveLength(0);
  });
});
