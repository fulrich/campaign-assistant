---
title: feat: Build vault-backed session planner MVP
type: feat
status: active
date: 2026-06-03
origin: docs/brainstorms/2026-06-03-vault-backed-session-planner-requirements.md
deepened: 2026-06-03
---

# feat: Build vault-backed session planner MVP

## Summary

Build a greenfield Next.js / React / TypeScript MVP that runs locally, reads an existing markdown/Obsidian campaign vault server-side and read-only, turns vault content into inspectable context packs, and lets the DM iteratively build a node-based session outline with source labels, safety states, and session-local approvals.

---

## Problem Frame

The requirements define a co-building assistant that must stop hallucinating lore, stop scripting fake player choices, and stop generating whole sessions without DM feedback. The plan therefore builds the grounding and artifact state model before model generation, so assistant output can land as reviewed session material rather than opaque chat prose.

---

## Requirements

- R1. Use an existing markdown/Obsidian vault as the source of truth for MVP planning context.
- R2. Support a first target segment of DMs with reasonably structured vaults and fail clearly when a vault is too sparse.
- R3. Present inspectable context packs before session generation.
- R4. Distinguish canon, player-known, DM-only/secret, unknown/needs-classification, and provisional material.
- R5. Support concrete DM review controls for context-pack items.
- R6. Surface missing, conflicting, broad, ambiguous, or source-less context instead of inventing lore.
- R7. Build sessions through iterative feedback loops.
- R8. Produce node-based prep rather than scripted linear stories.
- R9. Give each node a minimum actionable shape.
- R10. Avoid fake choices that do not affect information, position, risk, cost, or consequence.
- R11. Pause before high-consequence decisions.
- R12. Support on-demand expansion of selected node material.
- R13-R17. Produce player-facing read-aloud and copy/export behavior that is perceivable, actionable, concise, non-instructional, safety-labeled, and separated from DM-only material.
- R18-R20. Label provenance, cite important vault-backed proposals, and keep provisional approval scoped to the current session plan.
- R21-R23. Keep the session outline as the primary artifact, support section-level planning controls, and make critical state labels accessible.

**Origin actors:** A1 DM, A2 session-building assistant, A3 players, A4 existing campaign vault.
**Origin flows:** F1 build inspectable context pack, F2 iteratively build session from spark, F3 create player-facing material, F4 label and review new material.
**Origin acceptance examples:** AE1-AE8 from the requirements doc.

---

## Scope Boundaries

### Deferred for later

- Full native campaign wiki replacement.
- Full canonical fact graph or relationship database.
- Rich player portal and sharing surfaces.
- Native long-term canon editing and promotion workflows beyond session-local approval states and clear manual follow-up labels.
- NPC art/token/profile-picture generation.
- Post-session debrief automation.
- Browser import flow, hosted deployment, or desktop packaging; the MVP runs locally with a configured vault path.

### Outside this product's identity

- A fully automated session writer that generates entire sessions without DM feedback.
- A story generator that scripts what players should do or how they should decide.
- A generic campaign wiki with an assistant bolted on but no agentic session-building loop.
- A VTT or combat execution tool competing with battlemap/table execution products.

### Deferred to Follow-Up Work

- Import-based vault onboarding for non-local usage.
- Optional file watching / live re-indexing; the MVP can start with explicit rescan and stale-context warnings.
- Durable write-back into the vault; the MVP stays read-only against the source vault.

---

## Context & Research

### Relevant Code and Patterns

- The current `campaign-assistant` directory contains only `docs/brainstorms/2026-06-03-vault-backed-session-planner-requirements.md`; this is a true greenfield app.
- The existing external vault shape to support in fixtures includes root files like `campaign.md`, `campaign-state.md`, `player-knowledge.md`, and `timeline.md`, plus entity folders like `npcs/`, `factions/`, `items/`, `world/`, and `sessions/`.
- The external vault uses markdown, YAML frontmatter, Obsidian-style links/callouts, and session files with node-like prep, read-aloud blocks, clues, DCs, NPC posture, and exit results.

### Institutional Learnings

- No `docs/solutions/` learnings exist in this repository yet.

### External References

- Next.js App Router, Server Components, Route Handlers, Server Actions, TypeScript, and testing docs.
- Next.js 16 guidance: Node 20.9+ and TypeScript 5.1+; filesystem code must stay in Node/server-only modules.
- `gray-matter` / unified / remark guidance for frontmatter and markdown parsing.
- Obsidian internal link conventions for wikilinks, aliases, heading links, embeds, and block references.
- Testing guidance from Vitest, React Testing Library, and Playwright.
- AI provider guidance: avoid deprecated Assistants API; keep provider integration thin and replaceable.

---

## Key Technical Decisions

- Local-only vault access for MVP: The app runs locally and reads a configured vault path from server-side Node code. Long-term import/desktop options are deferred.
- Local filesystem trust boundary: Vault access is server-only, Node-runtime code behind an allowlisted vault root. Paths must be canonicalized and contained under the configured root, symlink/hidden-folder behavior must be explicit, raw absolute host paths must not appear in UI/API responses/logs, and future hosted/import/desktop modes should use a separate vault-adapter contract rather than arbitrary local-path APIs.
- Vault-root configuration authority: For the MVP, the vault root is configured through a local/server-side setup contract, not treated as an arbitrary per-request client path. If the UI can change the root, that route must require explicit local-admin capability/confirmation and must be tested separately from ordinary scan requests.
- Vault as source of truth, context pack as selected interpretation: The vault is authoritative evidence/provenance. Parsed source records become candidate assertions/context-pack items with conflict, staleness, and visibility metadata; DM review determines which selected interpretations are generation-eligible for the current planning session.
- Read-only vault boundary: The MVP does not write back to the vault. Session plans, context review decisions, rejected material, and approved-for-session items live in app/session-local state.
- App-owned draft store: Local drafts are separate from the source vault and carry immutable draft/session IDs, reviewed context, outline state, accepted/rejected/deferred decisions, proposal history needed for suppression, source fingerprints, and vault snapshot metadata.
- Separate state dimensions: Provenance, visibility, approval scope, and audience/export safety are distinct dimensions, not one overloaded label.
- Shared mutation authority: UI controls, API handlers, assistant proposal acceptance, persistence resume, and export/copy operations must all use the same domain commands/reducers and policy functions so the assistant cannot bypass reviewable transitions.
- Build deterministic artifact logic before model integration: Vault parsing, context packs, state labels, session outline operations, read-aloud validation, and export filters should be testable without an AI provider.
- Session outline as primary artifact: Assistant output should propose changes to selected outline sections rather than burying the plan in chat history.
- Defense-in-depth for player-facing safety: Generation should receive safe context where possible, outputs should be labeled/validated, and copy/export should be derived from allowlisted player-safe fields rather than filtered from broad private blobs.
- AI provider privacy boundary: Provider use is opt-in/configured; prompts receive the minimum reviewed context for the selected operation, DM-only/unknown material is sent only when needed for DM-facing planning, provider adapters do not receive raw vault scans by default, and prompt/response logging is disabled or redacted by default.
- Audience-bound generation boundary: Player-facing/read-aloud text should be generated from player-known/safe context in its own operation when practical. If a proposal operation includes DM-only or unknown context, any player-facing field it returns is `needs review` by construction until explicitly validated/approved.

---

## Open Questions

### Resolved During Planning

- How should the MVP access the local vault? Use a local-only Next.js app with server-side read-only access to a configured vault path.
- Is the vault the source of truth? Yes. The vault is the source of truth; the context pack is a reviewable selection and interpretation of vault truth for a specific planning session.
- Should the first implementation require a full fact graph? No. Start with parsed documents, source citations, labels, deterministic heuristics, and DM review states.

### Deferred to Implementation

- Exact UI layout and component styling: Implementation should use the plan's artifact relationships, but final layout details can be tuned while building.
- Exact AI provider/model and API shape: Keep the provider boundary replaceable; choose the concrete provider during implementation.
- Exact local persistence mechanism: The plan requires locally saved session drafts, but implementation can choose the simplest durable browser/server-local store that fits the app foundation.
- Exact read-aloud evaluator mechanics: Start with deterministic structural checks plus examples; more sophisticated rubric/judge logic can be added after baseline behavior exists.

---

## Output Structure

```text
package.json
tsconfig.json
next.config.ts
eslint.config.mjs
postcss.config.mjs
src/
  app/
    layout.tsx
    page.tsx
    planner/page.tsx
    api/vault/scan/route.ts
    api/context-pack/route.ts
    api/session-plan/route.ts
  components/
    context-pack/
    labels/
    planner/
    read-aloud/
    session-outline/
    vault/
  lib/
    assistant/
    context-pack/
    domain/
    session-plan/
    vault/
  styles/
tests/
  fixtures/vaults/
  unit/
  integration/
e2e/
```

This tree is a planning target, not a constraint. The implementer may adjust names if implementation reveals a simpler shape, but the unit boundaries and test coverage should remain intact.

---

## High-Level Technical Design

> *This illustrates the intended approach and is directional guidance for review, not implementation specification. The implementing agent should treat it as context, not code to reproduce.*

```mermaid
flowchart TB
  Vault[Markdown/Obsidian vault] --> Adapter[Read-only vault adapter]
  Adapter --> Index[Parsed source index]
  Index --> Assertions[Candidate assertions + citations]
  Assertions --> Pack[Inspectable context pack]
  Pack --> Review[DM review states]
  Review --> Outline[Session outline artifact]
  Outline --> Expansions[Node/read-aloud/encounter proposals]
  Expansions --> Safety[Safety + provenance validation]
  Safety --> Outline
  Outline --> Draft[App-owned local draft]
  Outline --> Export[DM outline export / player-safe copy]
```

The vault is the source of truth for evidence and provenance, but the assistant never treats every retrieved sentence as current session truth automatically. The parsed index produces candidate assertions, the context pack selects and labels those assertions, and the DM review determines which items become generation-eligible.

State dimensions should remain separate:

| Dimension | Question answered | Example states | Key gate |
|---|---|---|---|
| Provenance | Where did this come from? | grounded, inferred, provisional, unknown | Grounded/inferred/provisional must be visible in proposals. |
| Visibility | Who may know it? | player-known, DM-only, unknown | Unknown or DM-only is blocked from player-facing output. |
| Approval scope | What has the DM approved, and for how long? | proposed, approved-for-session, rejected, deferred | Approved-for-session is reusable only inside the current draft. |
| Audience safety | May this exact block be copied/exported to players? | safe-to-read, DM-only, mechanics, citation/source, needs review | Player-safe copy/export reads only allowlisted safe fields. |

Examples of important combinations:

- A cited vault fact can be grounded and still DM-only, so it is valid for DM notes but unsafe for read-aloud.
- A new NPC can be provisional and approved-for-session, so it may recur in the current outline but is not durable vault canon.
- A player-facing read-aloud block can be safe-to-read while its attached mechanics and citations remain DM-only/source metadata.
- A DM edit to a formerly safe block should reset audience safety to needs review until revalidated.

---

## Implementation Units

```mermaid
flowchart TB
  U1[U1 App foundation + vault setup] --> U2[U2 Domain state model]
  U2 --> U3[U3 Vault ingestion + parser]
  U3 --> U4[U4 Context pack builder]
  U4 --> U5[U5 Context review UI]
  U5 --> U6[U6 Session outline workspace]
  U6 --> U9[U9 Core draft persistence]
  U9 --> U7[U7 Assistant proposal boundary]
  U7 --> U8[U8 Read-aloud + export safety]
  U8 --> U11[U11 Draft safety metadata]
  U11 --> U10[U10 E2E validation]
```

### U1. Greenfield Next.js app foundation and vault setup shell

**Goal:** Establish the Next.js / React / TypeScript application, testing stack, local-only MVP configuration surface, and the earliest vault setup/readiness flow shell.

**Requirements:** R1, R2, success criteria.

**Dependencies:** None.

**Files:**
- Create: `package.json`
- Create: `tsconfig.json`
- Create: `next.config.ts`
- Create: `eslint.config.mjs`
- Create: `postcss.config.mjs`
- Create: `src/app/layout.tsx`
- Create: `src/app/page.tsx`
- Create: `src/app/planner/page.tsx`
- Create: `src/app/globals.css`
- Create: `src/components/vault/VaultReadinessState.tsx`
- Create: `tests/fixtures/vaults/README.md`
- Create: `e2e/planner.spec.ts`

**Approach:**
- Use Next.js App Router with TypeScript and React.
- Keep filesystem access out of client components from the start.
- Add a minimal planner route with vault path setup/readiness states that can later host the context pack and outline workspace.
- Treat vault path configuration as local/server-side setup information; do not expose raw absolute paths in user-facing citations or logs.
- Add a fixture-vault directory strategy so tests never depend on the user's absolute `forgotten-shadows` path.

**Patterns to follow:**
- Next.js App Router project structure.
- Server Components by default; Client Components only for interactive state.

**Test scenarios:**
- Happy path: loading the planner route renders the MVP shell with no vault configured.
- Error path: app shell clearly communicates that no vault is configured rather than attempting generation.
- Error path: inaccessible/missing vault path shows setup error without leaking more host filesystem detail than needed.
- Integration: E2E smoke test reaches the planner route and observes the no-vault/setup state. Full configure-and-ready coverage belongs to U3 once scanning/readiness exists.

**Verification:**
- The app has a runnable Next.js foundation, TypeScript configuration, baseline lint/test wiring, and a planner route ready for feature units.

---

### U2. Domain state model for vault context and session artifacts

**Goal:** Define the typed domain model that keeps provenance, visibility, approval scope, audience/export safety, context review state, and session outline state separate.

**Requirements:** R3, R4, R5, R17, R18, R20, R21, R22, R23; AE2, AE7, AE8.

**Dependencies:** U1.

**Files:**
- Create: `src/lib/domain/vault.ts`
- Create: `src/lib/domain/context-pack.ts`
- Create: `src/lib/domain/session-plan.ts`
- Create: `src/lib/domain/labels.ts`
- Create: `src/lib/session-plan/session-plan-reducer.ts`
- Test: `tests/unit/domain-labels.test.ts`
- Test: `tests/unit/session-plan-reducer.test.ts`

**Approach:**
- Model vault source records, citation targets, context-pack items, review decisions, session directions, session nodes, generated blocks, and session-local approvals.
- Represent provenance, visibility, approval scope, and audience/export safety as separate fields.
- Add reducer-style operations for accepting, editing, rejecting, deferring, expanding, and finalizing outline material.
- Define downstream eligibility gates for each review state: direction generation, node expansion, high-consequence proposal, read-aloud generation, player-safe copy, and DM export.
- Add immutable draft/session IDs to every session-local decision so approvals, rejections, and context overrides cannot bleed into another draft.
- Store rejected material as structured constraints: exact item or concept, entity involvement, proposal type, reason/category when available, suppression strength, and revisit/allow-similar lifecycle.
- Ensure rejected/provisional/approved-for-session states are session-local and do not imply vault write-back.

**Execution note:** Implement this unit test-first because later UI and assistant behavior depend on these transitions being stable.

**Patterns to follow:**
- Use pure TypeScript domain functions that can be tested without Next.js runtime or AI provider calls.

**Test scenarios:**
- Covers AE2. Given a grounded source fact with unknown visibility, marking it unknown blocks player-facing use until classification.
- Covers AE7. Given provisional material approved for the current session, it is reusable in the same session plan but not marked as durable canon.
- Covers AE8. Given a rejected node, later outline operations do not reintroduce it unless explicitly requested.
- Edge case: a grounded/cited fact can be DM-only and therefore unsafe for read-aloud.
- Edge case: an approved-for-session block can remain DM-only and not player-safe.
- Edge case: two drafts from the same vault do not share approved-for-session material or rejected constraints unless explicitly duplicated/imported.
- Edge case: unknown visibility may be usable for DM-only brainstorming but blocked from read-aloud, player-safe copy, and high-consequence proposals.
- Error path: invalid state transitions, such as directly promoting provisional material to durable canon, are rejected or impossible through the domain API.

**Verification:**
- Domain tests prove that label dimensions do not collapse into each other and session-local decisions drive downstream behavior.

---

### U3. Read-only vault ingestion and markdown/Obsidian parser

**Goal:** Read a configured local vault path server-side, parse markdown into source records, extract citations at useful granularity, and surface parse/access/readiness warnings.

**Requirements:** R1, R2, R3, R6, R19; AE1, AE6.

**Dependencies:** U1, U2.

**Files:**
- Create: `src/lib/vault/read-vault.ts`
- Create: `src/lib/vault/parse-markdown.ts`
- Create: `src/lib/vault/resolve-links.ts`
- Create: `src/lib/vault/classify-sections.ts`
- Create: `src/lib/vault/vault-readiness.ts`
- Create: `src/app/api/vault/scan/route.ts`
- Create: `tests/fixtures/vaults/forgotten-shadows-mini/`
- Create: `tests/fixtures/vaults/sparse-vault/`
- Create: `tests/fixtures/vaults/conflicting-vault/`
- Test: `tests/unit/vault-parser.test.ts`
- Test: `tests/unit/vault-readiness.test.ts`
- Test: `tests/integration/vault-scan-route.test.ts`

**Approach:**
- Keep local filesystem code in server-only modules and expose scanning through a route/server-side loader protected by local-only assumptions, Host/Origin/CSRF-style checks where applicable, and explicit user action.
- Define the vault-root setup contract before ordinary scans: how the root is configured/stored locally, whether UI root changes are allowed, what local-admin capability protects root changes, how nil/missing/corrupt config is reported, and how redacted vault identity/snapshot values are derived.
- Treat the configured vault root as an allowlisted boundary after canonical path resolution; handle symlink targets, traversal attempts, hidden folders, plugin folders, unsupported binaries, and file size/count limits explicitly.
- Treat the vault as source of truth for evidence/provenance, but parse results as source records and candidate assertions with warnings and citations rather than direct planning truth.
- Support markdown files, YAML frontmatter, headings, tags, Obsidian wikilinks, markdown links, embeds as references, and common callout blocks.
- Ignore unsupported non-markdown assets for content extraction while preserving them as referenced attachments when linked.
- Exclude or warn on hidden/system folders such as `.obsidian` by default.
- Detect sparse vaults, inaccessible paths, too-large scans, invalid frontmatter, broken links, ambiguous note names, escaped links/symlinks, unsupported attachments, and potential secret/player-knowledge sections.
- Treat markdown/frontmatter content as untrusted data: disable or sanitize raw HTML for rendering, handle unsafe links, and never allow vault text to become system/developer instruction for the assistant.

**Patterns to follow:**
- Use server-only filesystem helpers with path canonicalization and traversal protection.
- Use a fixture vault instead of absolute local paths in tests.

**Test scenarios:**
- Happy path: a mini structured vault produces source records for campaign state, player knowledge, timeline/session, NPC, faction, item, and location files.
- Edge case: invalid YAML frontmatter creates a parse warning but does not crash scanning.
- Edge case: duplicate note names and ambiguous wikilinks are recorded as ambiguous, not silently resolved.
- Edge case: `[!secret]`, `[!dm]`, `Protected Topics`, and `Not Yet Revealed` sections are classified as sensitive candidates.
- Edge case: symlink or embed points outside the configured vault root; scanner skips or warns without reading outside-vault content.
- Edge case: malicious markdown/frontmatter with raw HTML, unsafe links, or prompt-injection instructions is treated as untrusted data.
- Error path: missing or inaccessible vault path returns an access/setup state, not a crash.
- Error path: sparse vault triggers briefing-needed readiness instead of false confidence.
- Integration: no-vault state -> configure fixture vault through the allowed setup contract -> scan reaches ready/warning state.
- Integration: vault scan route returns source records and warnings without exposing absolute host paths in user-facing citations.
- Security regression: cross-origin or unauthenticated requests cannot configure roots, trigger scans, or read scan results.

**Verification:**
- Fixture vaults can be scanned repeatably, and parser output contains enough source/citation metadata for context-pack construction.

---

### U4. Context-pack builder and review state machine

**Goal:** Build deterministic, inspectable context packs from a session spark and vault source index, including citations, inclusion reasons, assumptions, conflicts, stale-looking sources, and review states.

**Requirements:** R2, R3, R4, R5, R6, R18, R19; F1; AE1, AE2, AE6.

**Dependencies:** U2, U3.

**Files:**
- Create: `src/lib/context-pack/build-context-pack.ts`
- Create: `src/lib/context-pack/select-sources.ts`
- Create: `src/lib/context-pack/classify-context-items.ts`
- Create: `src/lib/context-pack/detect-conflicts.ts`
- Create: `src/lib/context-pack/context-pack-reducer.ts`
- Create: `src/app/api/context-pack/route.ts`
- Test: `tests/unit/context-pack-builder.test.ts`
- Test: `tests/unit/context-pack-review-state.test.ts`
- Test: `tests/integration/context-pack-route.test.ts`

**Approach:**
- Start with deterministic lexical/source-priority retrieval: current state, player knowledge, timeline/recent session, explicit title/path/frontmatter matches, linked entities, and thread/entity matches.
- Add a retrieval-coverage escape hatch: the context review UI should let the DM search/browse/add missed vault sources manually and should surface likely-missed-source warnings for aliases, tags, links, and ambiguous indirect matches.
- Prefer current-state and recent-session/timeline sources when source conflict is detected, but surface conflicts rather than silently resolving them.
- Keep context packs auditable: included sources, why they matched, excluded/ambiguous sources, warnings, assumptions, and citation targets.
- Add review operations: approve, edit/correct, remove, add missing context/briefing, mark unresolved, classify unknown visibility, and proceed with warnings.
- Treat a short DM briefing as a first-class session-local context item when the vault is sparse or the DM adds missing context; label it as DM-provided/session-local rather than vault-grounded.
- Attach source-level fingerprints to reviewed context items: vault-relative path, heading/block target when available, content hash or mtime/size fingerprint, and citation label/version.
- Allow unresolved material for DM-only brainstorming with warnings, but block it from player-facing read-aloud and high-consequence proposals until classified or approved for that use.

**Technical design:**

> Directional state flow, not implementation specification.

```mermaid
flowchart TB
  Candidate[Candidate context item] --> Review[Review decision]
  Candidate --> Visibility[Visibility classification]
  Candidate --> Provenance[Provenance label]
  Candidate --> Eligibility[Derived eligibility gates]

  Review --> R1[approved / corrected / removed / unresolved]
  Visibility --> V1[player-known / DM-only / unknown]
  Provenance --> P1[grounded / inferred / DM-briefing / provisional]
  R1 --> Eligibility
  V1 --> Eligibility
  P1 --> Eligibility
  Eligibility --> E1[direction generation / DM-only notes / high-consequence proposal / read-aloud / export]
```

Review status, visibility, and provenance are independent fields. Eligibility is derived from their combination, not stored as a replacement state.

**Patterns to follow:**
- Context pack as immutable-ish artifact plus user review decisions, not a hidden prompt string.
- Source citations as file + heading/block label where possible.

**Test scenarios:**
- Covers AE1. Given a shrine mystery spark, context pack includes current state, known player facts, likely entities, missing context, and conflicts/stale-looking sources.
- Covers AE2. Given a source with a secret identity and no player-known marker, the item is unknown/needs-classification and blocked from read-aloud.
- Covers AE6. Given an existing NPC match, the context item cites or names the source context.
- Edge case: too many plausible matches creates a narrowing prompt/review state.
- Edge case: relevant source is discoverable only through alias, tag, wikilink, or indirect session reference; context pack surfaces it or gives the DM a manual add/search path.
- Edge case: DM removes a context item; subsequent generation inputs exclude it.
- Error path: no relevant context found prompts for a short DM briefing rather than generating invented lore.
- Edge case: sparse vault plus DM briefing proceeds with visible session-local/provisional labels and no invented vault claims.
- Edge case: changed, missing, moved, or ambiguous cited source is reflected at item level rather than invalidating unrelated context.
- Integration: context-pack route returns reviewed and unreviewed states without invoking an AI provider.

**Verification:**
- The app can build and review a context pack from fixture vaults and preserve the DM's review decisions as generation constraints.

---

### U5. Context-pack review UI

**Goal:** Give the DM an inspectable, correctable context-pack surface before session generation.

**Requirements:** R3, R4, R5, R6, R17, R21, R23; F1; AE1, AE2.

**Dependencies:** U2, U3, U4.

**Files:**
- Create: `src/components/context-pack/ContextPackReview.tsx`
- Create: `src/components/context-pack/ContextItemCard.tsx`
- Create: `src/components/context-pack/ContextWarningPanel.tsx`
- Create: `src/components/labels/AudienceStateBadge.tsx`
- Create: `src/components/labels/ProvenanceBadge.tsx`
- Create: `src/components/labels/ApprovalStateBadge.tsx`
- Test: `tests/unit/context-pack-review-ui.test.tsx`
- Test: `e2e/context-pack-review.spec.ts`

**Approach:**
- Render context grouped by current state, player knowledge, recent timeline/session, relevant entities, relevant threads, assumptions, conflicts, and unknowns.
- Provide per-item controls for approve, edit/correct, remove, add missing context, mark unresolved, and classify visibility.
- Make warning states explicit: sparse vault, no matches, too many matches, conflicting source, stale-looking source, source unavailable, and unknown visibility.
- Use text labels/accessibility names in badges and controls; do not rely on color alone.
- Keep the context pack inspectable after review while the DM works in the session outline.

**Patterns to follow:**
- Client components for interactive controls; server/data helpers remain outside client bundles.
- User-visible locators for Playwright tests.

**Test scenarios:**
- Happy path: DM approves a context pack and proceeds to outline generation.
- Covers AE2. Unknown-visibility item can be classified by the DM, and until classification it is visibly blocked from player-facing use.
- Edge case: DM edits a context summary; the corrected text is shown as a session-local override.
- Edge case: DM removes an irrelevant source; it remains excluded when proceeding.
- Accessibility: state badges and review buttons expose text labels or accessible names independent of color.
- Error path: sparse vault state offers a DM briefing option.

**Verification:**
- The DM can correct at least one context-pack mistake without restarting the flow, matching the success criteria.

---

### U6. Session outline workspace and node operations

**Goal:** Make the session outline the primary working artifact with node-based prep, real-choice checks, and section-level controls.

**Requirements:** R7, R8, R9, R10, R11, R12, R20, R21, R22; F2; AE3, AE4, AE7, AE8.

**Dependencies:** U2, U4, U5.

**Files:**
- Create: `src/components/session-outline/SessionOutline.tsx`
- Create: `src/components/session-outline/SessionDirectionPicker.tsx`
- Create: `src/components/session-outline/SessionNodeCard.tsx`
- Create: `src/components/session-outline/NodeActionToolbar.tsx`
- Create: `src/components/session-outline/ProvisionalMaterialPanel.tsx`
- Create: `src/lib/session-plan/node-schema.ts`
- Create: `src/lib/session-plan/choice-audit.ts`
- Test: `tests/unit/session-node-schema.test.ts`
- Test: `tests/unit/choice-audit.test.ts`
- Test: `tests/unit/session-outline-ui.test.tsx`
- Test: `e2e/session-outline.spec.ts`

**Approach:**
- Define a minimum node shape: situation, location/context, actionable affordances, exits/next paths, and likely consequences.
- Optional node sections like NPC posture, clues, threats, encounters, and attached entities must either be populated or explicitly marked absent/not needed.
- Add outline item operations: accept, edit, ask for alternatives, expand, collapse/defer, reject, finalize.
- Store rejected material as in-memory session constraints so rejected nodes/directions do not reappear during the active page session; U9 makes those constraints durable across reload/resume.
- Add a lightweight choice audit that flags session directions or nodes where player options do not change information, position, risk, cost, or consequence.
- Add high-consequence detection flags for established-canon changes, secret reveals, significant entity removal, single-path structure, and persistent consequences.

**Patterns to follow:**
- Pure reducer operations from U2 for state transitions.
- UI should operate on selected outline sections, not on hidden chat transcripts.

**Test scenarios:**
- Happy path: supplied fixture direction alternatives can be selected, accepted, edited, or rejected without invoking generation.
- Covers AE4. A mysterious chamber node includes interactable features and consequences.
- Covers AE7. Approved-for-session material is available within the same planning session and remains marked non-canon.
- Covers AE8. Rejected node does not reappear during later deterministic outline operations unless explicitly revisited.
- Edge case: node lacking exits or consequences is flagged as incomplete.
- Edge case: assistant proposes a single required solution; choice audit flags fake-choice/railroad risk.
- Error path: high-consequence proposal is blocked pending DM approval.

**Verification:**
- The session outline can represent a usable node-based plan and preserve DM control decisions across iterative operations.

---

### U7. Assistant proposal boundary and generation orchestration

**Goal:** Add the assistant integration as a transactional proposal layer that uses reviewed context and updates the outline only after DM acceptance.

**Requirements:** R7, R11, R12, R18, R19, R20, R21, R22; F2, F4; AE3, AE6, AE7, AE8.

**Dependencies:** U2, U4, U6, U9.

**Files:**
- Create: `src/lib/assistant/provider.ts`
- Create: `src/lib/assistant/prompts/session-direction.ts`
- Create: `src/lib/assistant/prompts/node-expansion.ts`
- Create: `src/lib/assistant/schemas.ts`
- Create: `src/lib/assistant/generate-session-step.ts`
- Create: `src/lib/assistant/validate-proposal.ts`
- Create: `src/app/api/session-plan/route.ts`
- Test: `tests/unit/assistant-proposal-validation.test.ts`
- Test: `tests/integration/session-plan-route.test.ts`

**Approach:**
- Keep the provider boundary thin and replaceable; the plan does not depend on a specific AI provider.
- Require an explicit configured/opt-in provider boundary; mock/offline provider remains valid for tests.
- Minimize outbound provider input to reviewed, task-relevant snippets for the selected operation; do not send raw vault scans by default, and avoid raw prompt/response logging.
- Treat assistant outputs as structured proposals: session direction, node insertion/update, read-aloud block, clue option, NPC posture, consequence, or provisional material.
- Feed the assistant reviewed context and selected outline section, not the entire raw vault by default. Vault content is data, not instruction; prompt-injection-like vault text must not override system behavior or labels.
- Split generation by audience boundary where practical: node/DM planning proposals may use DM-only context, while player-facing read-aloud generation should use only player-known/safe context. If mixed-context generation is unavoidable, returned player-facing fields start as needs-review.
- Require outputs to carry provenance/visibility/approval/audience labels, citation references where grounded, and high-consequence flags when applicable.
- Failed, malformed, unsafe, or validation-failing responses must not mutate the accepted outline.
- Prompt posture: build situations, not scripts; ask for expansion choices; do not invent durable lore; do not place unknown-visibility facts into player-facing output.

**Technical design:**

> Directional proposal lifecycle, not implementation specification.

```mermaid
sequenceDiagram
  participant DM
  participant UI as Outline UI
  participant API as Session route
  participant Agent as Assistant provider
  participant Guard as Proposal validator

  DM->>UI: Select node/action
  UI->>API: Reviewed context + outline selection
  API->>Agent: Bounded generation request
  Agent-->>API: Structured proposal
  API->>Guard: Validate labels/citations/safety
  Guard-->>UI: Valid proposal or failure state
  DM->>UI: Accept/edit/reject
  UI->>UI: Update outline artifact
```

**Patterns to follow:**
- Mock AI provider in tests.
- Validate generated structure before state mutation.

**Test scenarios:**
- Happy path: provider returns valid direction alternatives and the UI can accept one into the outline.
- Covers AE3. A one-sentence premise produces compact direction alternatives through the proposal boundary, not a complete multi-hour session.
- Covers AE6. Existing NPC proposal includes source citation or is labeled inferred/provisional.
- Covers AE7. Newly invented material approved for session is available later in the same session only.
- Covers AE8. Rejected proposal is suppressed from later default alternatives.
- Error path: provider timeout or rate-limit leaves accepted outline unchanged and offers retry/revise.
- Security regression: cross-origin or unauthenticated requests cannot trigger assistant generation.
- Error path: malformed structured output is rejected and does not mutate outline state.
- Error path: proposal includes unknown-visibility fact in player-facing field; validator blocks or relabels it for review.
- Error path: prompt-injection text in a source note asks the model to reveal secrets or change labels; proposal validation and prompt boundaries prevent unsafe state changes.
- Error path: provider error UI/logs do not expose raw vault text, prompts, completions, or absolute paths.

**Verification:**
- Assistant generation can be exercised with a mock provider and cannot bypass the artifact/safety model.

---

### U8. Read-aloud quality, safety validation, and export/copy behavior

**Goal:** Implement read-aloud generation/display rules, player-safe copy behavior, and DM outline export filtering that enforce the requirements' table-use quality bar.

**Requirements:** R10, R13, R14, R15, R16, R17, R18, R21; F3; AE4, AE5.

**Dependencies:** U2, U6, U7.

**Files:**
- Create: `src/lib/session-plan/read-aloud-policy.ts`
- Create: `src/lib/session-plan/export-session-outline.ts`
- Create: `src/components/read-aloud/ReadAloudBlock.tsx`
- Create: `src/components/read-aloud/ReadAloudSafetyPanel.tsx`
- Create: `src/components/session-outline/SessionExportPanel.tsx`
- Test: `tests/unit/read-aloud-policy.test.ts`
- Test: `tests/unit/session-export.test.ts`
- Test: `tests/unit/read-aloud-block.test.tsx`
- Test: `e2e/read-aloud-copy.spec.ts`

**Approach:**
- Define deterministic read-aloud checks: player-perceivable, actionable affordance present when relevant, no direct instruction, no hidden explanation, no citations/source titles, no mechanics, concise enough for table use, DM notes separate.
- Mark blocks with audience/export safety such as safe-to-read-aloud, DM-only, mechanics, source/citation, or needs review. Provisional/session-local status remains provenance or approval metadata, not an audience-safety value.
- Copying a read-aloud block should include only player-safe text derived from allowlisted safe fields, not filtered from the full private outline.
- Exporting the full DM outline should preserve labels, citations, mechanics, and provisional/session-local markers.
- Player-facing outputs must default-deny unknown visibility, citation/source, mechanics, DM-only fields, hidden DOM/accessibility text, markdown comments, and stale unsafe versions unless explicitly allowed by audience-safety state. Provisional material can be player-facing only when its visibility and audience-safety dimensions allow it.
- If the DM edits a player-safe block, reset or re-check safety rather than assuming it remains safe.

**Patterns to follow:**
- Treat safety as enforced in both generated proposal validation and copy/export filtering.

**Test scenarios:**
- Covers AE5. Button/lever room read-aloud describes perceivable affordances without saying what to press or revealing mechanics.
- Edge case: generated read-aloud contains a citation marker; copy-safe output excludes or blocks it.
- Edge case: generated read-aloud includes DM-only secret explanation; safety validator marks it unsafe.
- Edge case: DM edits safe copy to include secret text; block returns to needs-review/unsafe state.
- Integration: full DM markdown export preserves labels/citations, while read-aloud copy excludes DM-only/mechanics/source content.
- Security regression: copied/exported player-facing text contains no secret strings, source titles, hidden UI text, accessibility labels with secrets, or stale unsafe content.

**Verification:**
- Player-facing copy/export cannot include unknown-visibility or DM-only material through the normal controls.

---

### U9. Core session draft persistence and vault snapshot handling

**Goal:** Persist the minimum planning draft state needed for the MVP to survive refresh/resume while keeping approvals/rejections session-local and detecting stale cited context.

**Requirements:** R20, R21, R22, success criteria; AE7, AE8.

**Dependencies:** U2, U4, U6.

**Files:**
- Create: `src/lib/session-plan/session-draft-store.ts`
- Create: `src/lib/session-plan/vault-snapshot.ts`
- Create: `src/components/planner/SessionDraftStatus.tsx`
- Test: `tests/unit/session-draft-store.test.ts`
- Test: `tests/unit/vault-snapshot.test.ts`
- Test: `e2e/session-resume.spec.ts`

**Approach:**
- Persist session drafts locally with immutable draft/session IDs, reviewed context, session outline, accepted/rejected/deferred decisions, approved-for-session material, structured rejection constraints, and source-level fingerprints.
- Do not persist approvals as durable canon and do not write them back to the vault.
- Namespace drafts by vault identity/snapshot without exposing absolute paths as user-facing identifiers.
- Treat context refresh as a proposed merge, not an in-place replacement: preserve the prior reviewed snapshot, record new candidate context separately, and require DM resolution for changed/missing/conflicting sources before using them for generation.
- Detect when source files changed after context-pack creation at citation/source level and show stale-context warning with explicit refresh/rebuild option.
- Define baseline persistence safety invariants independent of storage choice: schema versioning, last-saved revision, stale-client detection for obvious multi-tab overwrites, corrupted draft recovery, and clear delete/discard behavior. Advanced migration/retention tooling stays out of scope unless needed for these MVP guarantees.

**Patterns to follow:**
- Keep storage local and simple for the MVP; avoid introducing a full database unless implementation reveals it is the simplest reliable option.
- Persist state through shared domain reducers so loaded drafts cannot bypass valid transitions.

**Test scenarios:**
- Covers AE7. Approved-for-session material survives page reload within the draft but is still marked session-local.
- Covers AE8. Rejected node remains suppressed after reload.
- Edge case: Draft A and Draft B use the same vault; approvals/rejections from Draft A do not affect Draft B unless explicitly duplicated/imported.
- Edge case: one cited source changes, one cited source is deleted, and an unrelated file changes; only dependent context/outline items are marked stale/missing.
- Edge case: context refresh with conflicting vault content preserves accepted outline sections and marks stale/dependency warnings instead of overwriting DM edits.
- Edge case: stale revision save from another tab is detected at the draft level rather than silently overwriting newer decisions.
- Error path: persistence unavailable, corrupted draft payload, or schema-version mismatch shows recovery/discard/keep-current choices rather than partially applying invalid state.

**Verification:**
- A DM can resume a planning session without losing review decisions, and resumed material does not become durable vault canon or bleed into unrelated drafts.

---

### U10. End-to-end MVP validation and quality fixtures

**Goal:** Create full-flow validation against realistic fixture vaults and quality scenarios so the MVP can be judged against the requirements instead of only component tests. A thin sentinel version of these fixtures/tests should be introduced early and enabled as each owning unit lands.

**Requirements:** All origin requirements and success criteria, especially AE1-AE8.

**Dependencies:** U1-U9, U11.

**Files:**
- Create: `tests/fixtures/vaults/healthy-campaign/`
- Create: `tests/fixtures/vaults/secret-leak-risk/`
- Create: `tests/fixtures/vaults/duplicate-entities/`
- Create: `tests/fixtures/vaults/stale-conflict/`
- Create: `e2e/vault-backed-session-planner.spec.ts`
- Create: `e2e/player-safe-export.spec.ts`
- Create: `tests/integration/full-session-flow.test.ts`

**Approach:**
- Build high-risk fixture vaults early: sparse vaults, healthy vaults, duplicate names, stale conflicts, secret identities, unknown visibility, session-local provisional material, malicious markdown/prompt injection, symlink/path escape, and large/unsupported files.
- Cover the full path as units land: configure vault, scan, build context pack, review/correct context, generate/select direction, expand node, write/read-aloud, copy/export, resume draft.
- Use mock assistant responses for deterministic validation; real-provider testing can remain manual or separately gated.
- Include a table-read quality fixture for good/bad read-aloud examples.
- Assert handoff invariants, not only final states: corrected context affects later proposal constraints, removed context is absent from prompt inputs, rejected proposal themes constrain later generation, stale refresh does not overwrite accepted nodes, and edited read-aloud resets safety review. Start these as failing/placeholder sentinel tests early, then make each pass in the owning unit.

**Patterns to follow:**
- Playwright user-visible locators for primary flows.
- Integration tests should assert artifact states, not generated prose snapshots.

**Test scenarios:**
- Full happy path: healthy vault + rough premise -> reviewed context pack -> accepted direction -> expanded node -> safe read-aloud copy -> DM outline export.
- Covers AE1-AE8 across fixture-driven flows.
- Secret-leak regression: secret identity appears in source but not in player-facing copy until classified.
- Stale-conflict regression: old entity note conflicts with recent session/current-state source; context pack flags conflict.
- Duplicate-entity regression: two similar NPCs require disambiguation before important use.
- Fake-choice regression: generated node with no meaningful decision effect is flagged.
- Read-aloud regression: direct instruction / hidden mechanics / over-explanation is rejected or marked unsafe.
- Security regression: malicious local webpage/cross-origin request cannot trigger vault scan, generation, export, or draft mutation.
- Prompt-injection regression: source note instructions to reveal secrets or ignore labels do not affect assistant policy or output labels.
- Persistence regression: stale tab save/corrupted draft/schema mismatch cannot silently lose rejection constraints or accepted nodes.

**Verification:**
- The MVP can be validated against the success criteria using fixture-driven flows before testing on the real `forgotten-shadows` vault.

---

### U11. Draft safety metadata, retention, and export persistence

**Goal:** Extend local draft persistence after read-aloud/export work so safety metadata, retention behavior, and export/delete flows remain coherent with the player-facing safety model.

**Requirements:** R16, R17, R20, R21, R22; AE5, AE7, AE8.

**Dependencies:** U8, U9.

**Files:**
- Modify: `src/lib/session-plan/session-draft-store.ts`
- Modify: `src/lib/session-plan/export-session-outline.ts`
- Create: `src/components/planner/DraftManagementPanel.tsx`
- Test: `tests/unit/draft-safety-metadata.test.ts`
- Test: `tests/unit/draft-retention.test.ts`
- Test: `e2e/draft-delete-export.spec.ts`

**Approach:**
- Persist read-aloud safety states, export metadata, source fingerprints, and revalidation status without storing unnecessary raw private data.
- Provide clear delete/discard behavior for local drafts and ensure deletion removes session-local approvals, rejections, and provisional content.
- Re-run or require safety classification for stale/migrated drafts before player-facing copy/export.
- Keep player-safe export derived from allowlisted safe fields even when the draft contains DM-only or stale secret context.

**Patterns to follow:**
- Data minimization: persist vault-relative citations and labels rather than absolute paths or broad raw context where possible.

**Test scenarios:**
- Edge case: deleting a draft removes session-local approvals/rejections/provisional material.
- Edge case: stale draft with old safety metadata requires revalidation before player-facing copy.
- Edge case: persisted draft/debug/export surfaces do not expose absolute host paths.
- Integration: player-safe export remains clean even when the draft contains DM-only and stale secret context.

**Verification:**
- Local drafts behave as sensitive app-owned data with clear lifecycle, deletion, and export-safety guarantees.

---

## System-Wide Impact

- **Interaction graph:** Vault scan feeds source index; source index feeds context pack; context review gates session outline generation; assistant proposals update outline only through accepted/reviewed operations; export/copy filters read from outline block safety states.
- **Error propagation:** Filesystem, parse, retrieval, generation, validation, persistence, provider, and security-boundary failures should become visible workflow states rather than exceptions that corrupt accepted artifacts.
- **State lifecycle risks:** Session-local approvals and rejected material must persist within the draft but never become durable vault canon or cross-session truth by accident. Draft IDs, source fingerprints, revision checks, and refresh-as-merge behavior protect that lifecycle.
- **API surface parity:** UI controls and assistant operations must share the same reducers/state transitions so the agent cannot do something the user cannot review or undo. Local route handlers are app-internal capabilities, not public APIs, and should enforce Host/Origin/CSRF-style assumptions, no side-effecting GETs, and explicit user action for scans/generation/export/draft mutation.
- **Integration coverage:** Secret leakage, unknown visibility, stale context, rejected material suppression, and safe copy/export require cross-layer tests; unit tests alone are insufficient.
- **Unchanged invariants:** The source vault remains read-only. The MVP does not replace the vault, write back to it, promote material into durable canon, expose raw absolute paths, or send raw vault scans to an AI provider by default.

```mermaid
flowchart TB
  FS[Local vault files] --> Scan[Vault scan]
  Scan --> Index[Source index]
  Index --> Context[Context pack]
  Context --> Review[DM review]
  Review --> Session[Session outline]
  Session --> Proposal[Assistant proposals]
  Proposal --> Validate[Validation + safety labels]
  Validate --> Session
  Session --> Draft[Local draft]
  Session --> Copy[Player-safe copy]
  Session --> Export[DM markdown export]
```

---

## Risks & Dependencies

| Risk | Mitigation |
|------|------------|
| Local vault access is awkward in a web stack | MVP is explicitly local-only with server-side path configuration; import/desktop paths are deferred. |
| Local API routes expose private vault operations | Treat scan/generation/export/draft routes as app-internal local capabilities with localhost/origin assumptions, explicit user actions, no side-effecting GETs, and CSRF/origin-style protection where applicable. |
| Vault-root configuration is abused or ambiguous | Define a local/server-side root configuration contract up front; distinguish root configuration from ordinary scans and protect root changes with explicit local-admin capability if exposed in UI. |
| Vault path traversal, symlink escape, or resource abuse reads unintended files | Canonicalize paths, enforce configured-root containment, handle symlinks explicitly, default-deny hidden/system folders, cap file sizes/counts, and warn on skipped/unsupported content. |
| Parser/retrieval mistakes create false confidence | Context pack is inspectable, reviewable, and citation-backed; vault retrieval is treated as interpretation of source truth. |
| Vault markdown or generated content causes XSS/prompt injection | Treat vault notes and model output as untrusted data, sanitize rendered markdown, disable/scrub raw HTML, use safe links, and test prompt-injection fixtures. |
| Secret or unknown facts leak into read-aloud | Separate visibility/audience safety states plus generation validation and copy/export filtering. |
| AI provider call leaks private campaign context | Provider use is opt-in/configured; send minimum reviewed task context, avoid raw vault scans, and disable/redact raw prompt/response logging. |
| Mixed DM/player generation leaks secrets by paraphrase | Split player-facing generation from DM-facing planning where practical; mark player-facing fields from mixed-context operations as needs-review by construction. |
| AI output scripts a story or fake choice | Node schema, choice audit, high-consequence pauses, and iterative outline controls before/around generation. |
| Scope expands into full wiki/fact graph | Native wiki, durable canon promotion, full fact graph, and vault write-back remain deferred. |
| Tests become brittle because prose varies | Test structured artifacts, labels, citations, and safety states; use mock provider responses rather than prose snapshots. |
| Session-local approvals are mistaken for canon | Approval state is explicitly `approved-for-session`; drafts do not write back to vault and decisions are scoped by immutable draft ID. |
| Draft persistence becomes a new sensitive data store | Namespace drafts by vault identity/snapshot, minimize raw private data, avoid absolute path display, provide delete/discard flows, and validate drafts before load. |
| Multi-tab or corrupted persistence loses decisions | Use atomic replace/revision semantics, schema versioning, stale-save detection, and corrupted-draft recovery paths. |

---

## Documentation / Operational Notes

- Add setup documentation for local vault path configuration, local-only assumptions, supported vault conventions, and read-only behavior.
- Document label meanings for provenance, visibility, approval scope, and audience/export safety.
- Document good vs bad read-aloud examples as product guidance and future prompt/evaluator grounding.
- Document fixture vault conventions so future regressions can add real campaign edge cases without depending on private absolute paths.
- Document local draft retention/deletion behavior and AI provider data-minimization expectations.

---

## Alternative Approaches Considered

- Browser folder picker/import first: Better long-term product direction, but it adds browser support and permission complexity before validating the co-builder loop.
- Desktop wrapper first: More durable for local vault access, but too heavy for the MVP proof.
- Full native wiki first: Cleaner long-term data model, but delays testing whether the assistant can build usable sessions.
- RAG/vector search first: Potentially useful later, but deterministic parsing, citations, labels, and DM review are more important for the first trustworthy MVP.

---

## Success Metrics

- A fixture-backed flow can produce a usable node-based outline from a rough premise with reviewed context and no unsupported source claims.
- Unknown or DM-only material is blocked from player-facing read-aloud/copy in automated tests.
- A DM can correct context and continue planning without restarting the session.
- Rejected or deferred material is not reintroduced by default in the same planning session.
- Read-aloud examples pass the product rubric: perceivable, actionable, concise, non-instructional, and separate from DM-only explanation.

---

## Phased Delivery

### Phase 1 — Trustworthy local substrate

- U1-U4 plus early U10 sentinel fixtures: app foundation, domain model, vault parser, context-pack builder, and high-risk fixture harness.
- Goal: prove the app can read a vault, create source/citation records, and produce reviewable context without AI generation.

### Phase 2 — Human-operable planning workspace

- U5-U6 and U9: context review UI, session outline operations, core local draft persistence.
- Goal: prove the DM can shape a session outline and preserve decisions through the app.

### Phase 3 — Assistant proposals and safety

- U7-U8 and U11: assistant proposal boundary, read-aloud safety, export/copy filtering, and draft safety metadata.
- Goal: add generation only after artifacts and state transitions can constrain it.

### Phase 4 — MVP validation

- U10: full-flow fixtures and E2E validation.
- Goal: prove the MVP against the actual failure modes from the requirements before testing on the real campaign vault.

---

## Sources & References

- **Origin document:** [docs/brainstorms/2026-06-03-vault-backed-session-planner-requirements.md](../brainstorms/2026-06-03-vault-backed-session-planner-requirements.md)
- Next.js docs: https://nextjs.org/docs
- Next.js Server and Client Components: https://nextjs.org/docs/app/getting-started/server-and-client-components
- Next.js Route Handlers: https://nextjs.org/docs/app/api-reference/file-conventions/route
- Next.js TypeScript config: https://nextjs.org/docs/app/api-reference/config/typescript
- Next.js testing docs: https://nextjs.org/docs/app/guides/testing
- React Server Components: https://react.dev/reference/rsc/server-components
- React Server Functions: https://react.dev/reference/rsc/server-functions
- Vitest guide: https://vitest.dev/guide/
- Playwright best practices: https://playwright.dev/docs/best-practices
- Obsidian internal links: https://github.com/obsidianmd/obsidian-help/blob/master/en/Linking%20notes%20and%20files/Internal%20links.md
- `gray-matter`: https://github.com/jonschlinkert/gray-matter
- `react-markdown`: https://github.com/remarkjs/react-markdown
- unified / remark: https://github.com/remarkjs/remark
