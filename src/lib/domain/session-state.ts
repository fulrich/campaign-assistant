export type Provenance = 'grounded' | 'inferred' | 'dm-briefing' | 'provisional' | 'unknown';
export type Visibility = 'player-known' | 'dm-only' | 'unknown';
export type ApprovalScope = 'proposed' | 'approved-for-session' | 'rejected' | 'deferred';
export type AudienceSafety = 'safe-to-read' | 'dm-only' | 'mechanics' | 'source-citation' | 'needs-review';

export type EligibilityGate =
  | 'direction-generation'
  | 'dm-notes'
  | 'high-consequence-proposal'
  | 'read-aloud'
  | 'player-safe-copy'
  | 'dm-export';

export interface SourceFingerprint {
  vaultId: string;
  relativePath: string;
  heading?: string;
  contentHash?: string;
  mtimeMs?: number;
  size?: number;
}

export interface ContextItem {
  id: string;
  draftId: string;
  text: string;
  provenance: Provenance;
  visibility: Visibility;
  approval: ApprovalScope;
  audienceSafety: AudienceSafety;
  source?: SourceFingerprint;
}

export interface RejectionConstraint {
  id: string;
  draftId: string;
  targetId?: string;
  concept: string;
  proposalType: 'context' | 'direction' | 'node' | 'read-aloud' | 'other';
  reason?: string;
  suppression: 'exact' | 'similar';
  active: boolean;
}

export interface SessionDraft {
  id: string;
  vaultId: string;
  contextItems: ContextItem[];
  rejections: RejectionConstraint[];
}

export function canUseContextItem(item: ContextItem, gate: EligibilityGate): boolean {
  if (item.approval === 'rejected') return false;

  if (gate === 'dm-export') return true;

  if (item.approval !== 'approved-for-session') return false;

  switch (gate) {
    case 'dm-notes':
    case 'direction-generation':
      return true;
    case 'high-consequence-proposal':
      return item.visibility !== 'unknown';
    case 'read-aloud':
    case 'player-safe-copy':
      return item.visibility === 'player-known' && item.audienceSafety === 'safe-to-read';
    default: {
      const exhaustive: never = gate;
      return exhaustive;
    }
  }
}

export function updateContextReview(
  draft: SessionDraft,
  itemId: string,
  patch: Partial<Pick<ContextItem, 'approval' | 'visibility' | 'audienceSafety' | 'provenance' | 'text'>>,
): SessionDraft {
  return {
    ...draft,
    contextItems: draft.contextItems.map((item) => {
      if (item.id !== itemId) return item;
      return {
        ...item,
        ...patch,
        draftId: draft.id,
      };
    }),
  };
}

export function addRejectionConstraint(draft: SessionDraft, rejection: Omit<RejectionConstraint, 'draftId'>): SessionDraft {
  return {
    ...draft,
    rejections: [...draft.rejections, { ...rejection, draftId: draft.id }],
  };
}

export function activeRejectionsForDraft(draft: SessionDraft): RejectionConstraint[] {
  return draft.rejections.filter((rejection) => rejection.draftId === draft.id && rejection.active);
}
