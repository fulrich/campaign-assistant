---
date: 2026-06-03
topic: vault-backed-session-planner
---

# Vault-Backed Session Planner MVP

## Summary

Build a vault-backed Session Planner MVP for Campaign Assistant: the DM points it at an existing Obsidian/markdown campaign vault, the app builds an inspectable context pack, and the assistant iteratively helps create a playable session grounded in the campaign’s current world state.

---

## Problem Frame

The current local CLI/vault workflow can help generate material, but it fails in the moments that matter most for session prep. It invents lore that does not match the actual world, writes unhelpful read-aloud text, plans like it is telling a story instead of building a campaign, creates fake player decisions, and over-plans entire sessions without a feedback loop with the DM.

For this product to work, the assistant must understand enough of the campaign to build with the DM rather than around the DM. It needs to use the existing campaign vault as context, make its grounding visible, ask for direction at meaningful moments, and produce table-ready situations that players can act within.

---

## Actors

- A1. DM: The primary user who prepares, revises, and runs sessions.
- A2. Session-building assistant: The agentic collaborator that reads campaign context, proposes session material, asks for feedback, and labels uncertainty.
- A3. Players: The eventual audience for read-aloud text, clues, situations, and actionable spaces; they do not directly drive the MVP workflow.
- A4. Existing campaign vault: The temporary source of truth for campaign context in the MVP.

---

## Key Flows

- F1. Build an inspectable context pack
  - **Trigger:** The DM starts planning a session from a premise, location, thread, or rough idea.
  - **Actors:** A1, A2, A4
  - **Steps:** The assistant identifies relevant vault context, summarizes what it believes matters, separates known canon, player knowledge, DM-only/secret material, unknown-visibility material, and provisional assumptions, then asks the DM to approve, correct, remove, add to, or mark unresolved context before session generation.
  - **Outcome:** The session-planning loop begins from visible grounding rather than hidden prompt stuffing.
  - **Covered by:** R1, R2, R3, R4, R5

- F2. Iteratively build a session from a spark
  - **Trigger:** The DM provides or approves a session premise.
  - **Actors:** A1, A2
  - **Steps:** The assistant proposes a compact session shape, asks the DM which direction to pursue, expands selected parts into nodes, attaches relevant entities, and pauses before high-consequence lore or structure choices.
  - **Outcome:** The DM gets a playable node-based session plan without surrendering creative control.
  - **Covered by:** R6, R7, R8, R9, R10, R11

- F3. Create table-ready player-facing material
  - **Trigger:** A session node needs read-aloud, clues, exits, threats, interactable objects, NPC presentation, or environmental detail.
  - **Actors:** A1, A2, A3
  - **Steps:** The assistant writes what players perceive, exposes actionable affordances, avoids explaining hidden meaning, keeps DM-only notes separate, and avoids telling players what to do.
  - **Outcome:** The DM gets usable table text and actionable node details instead of prose that scripts the players.
  - **Covered by:** R12, R13, R14, R15

- F4. Label and review new material
  - **Trigger:** The assistant proposes new lore, a new entity, a contradiction-risky connection, or a major session consequence.
  - **Actors:** A1, A2, A4
  - **Steps:** The assistant labels the material as provisional, explains what it is grounded in, cites relevant context when possible, and asks for DM approval before using it as accepted material inside the current session plan.
  - **Outcome:** Creative generation stays fast while durable canon remains controlled.
  - **Covered by:** R3, R4, R16, R17

---

## Requirements

**Vault-backed grounding**
- R1. The MVP must use an existing Obsidian/markdown campaign vault as the initial source of truth rather than requiring a full native wiki before session planning can be tested.
- R2. The MVP is aimed first at DMs with a reasonably structured markdown vault: campaign overview or state notes, session history or timeline notes, and identifiable NPC/location/faction/item/thread files or sections. If the vault is too sparse or unstructured, the assistant must say that and ask for a short DM briefing instead of pretending the vault is sufficient.
- R3. Before generating session material, the assistant must present an inspectable context pack: current state, player knowledge, recent timeline or session context, relevant entities, relevant threads, conflicts or stale-looking sources, and any assumptions it is making.
- R4. The assistant must distinguish existing canon, player-known information, secret/DM-only information, unknown/needs-classification information, and provisional new material in its outputs.
- R5. Context pack review must support concrete DM actions: approve, edit/correct, remove as irrelevant, add missing context, mark unresolved, and proceed with warnings. Unknown-visibility facts must not be used in player-facing text until the DM classifies or approves them.
- R6. When the assistant lacks enough context, finds conflicting context, finds too many plausible matches, or cannot identify a source, it must name that state and ask for correction, narrowing, or additional context instead of confidently inventing missing lore.

**Iterative session co-building**
- R7. The assistant must build sessions through feedback loops: propose a small next step, ask the DM to choose or revise, then expand the selected direction.
- R8. The assistant must produce node-based session prep rather than a fully scripted linear story by default.
- R9. Every session node must include at least: situation, location/context, actionable affordances, exits or next paths, and likely consequences. NPC posture, clues, threats, encounters, and attached entities should be included when present, or explicitly marked as absent/not needed.
- R10. The assistant must avoid fake player decisions where the players are presented with choices that do not materially affect information, position, risk, cost, or consequence.
- R11. The assistant must pause before high-consequence decisions: changing established canon, revealing DM-only information to players, killing/removing a significant NPC/faction/location, committing the session to a single path, or creating consequences expected to persist beyond the session.
- R12. The assistant must support on-demand expansion of playable material for selected nodes, including NPC use, clue options, environmental affordances, scene complications, encounter ideas, faction reactions, and next-step prompts for the DM. These are expansions the DM requests or selects, not all mandatory in the base session outline.

**Player-facing table material**
- R13. Read-aloud text must describe what the players can perceive from their point of view, not what the DM knows is secretly happening.
- R14. Read-aloud text must surface actionable affordances in the space: doors, levers, buttons, tracks, NPCs, sounds, hazards, clues, exits, pressures, or other things the players can engage with.
- R15. Read-aloud text must avoid directly instructing players what to do, explaining the solution, or over-explaining hidden meaning. For example, prefer “You see a room with multiple doors. Off to one side is a red button. On the left, a rusted lever juts from the wall” over “You can press the button.”
- R16. Read-aloud blocks must be table-usable: concise enough to read aloud comfortably, separated from DM-only notes/mechanics, scannable for the DM, and free of secret explanations or source citations in the player-facing copy.
- R17. Generated blocks must carry an audience/safety state such as safe-to-read-aloud, DM-only, mechanics, source/citation, provisional, or needs classification. Copying/exporting a read-aloud block must include only player-safe text.

**Grounded creative generation**
- R18. Proposed session elements must identify whether they are grounded in vault context, inferred from existing context, newly invented as provisional material, or unknown/needs classification.
- R19. For any important proposal based on existing vault context, the assistant must cite or name the source context. If no source can be identified, it must label the proposal as inferred or provisional and ask for DM confirmation for important uses.
- R20. DM approval of provisional material in the MVP means “approved for this session plan,” not written back to the vault or promoted to durable canon. Approved-for-session material remains available to the assistant within the current planning session and is clearly marked in the session outline.

**Workspace interaction**
- R21. The session outline is the primary working artifact during planning. The context pack remains inspectable, and assistant interactions should operate on selected outline sections rather than burying the plan only in chat history.
- R22. Planning controls should let the DM accept, edit, ask for alternatives, expand, collapse/defer, reject, and finalize session material at the level of a session direction, node, read-aloud block, clue, NPC posture, consequence, or provisional lore item.
- R23. Critical state labels and review controls must not rely on color alone; they should have text labels or accessible names so secret/provisional/player-known states are not conveyed only visually.

---

## Acceptance Examples

- AE1. **Covers R2, R3, R5, R6.** Given a DM starts a session about an unresolved shrine mystery, when the assistant builds context, it shows the relevant current state, known player facts, likely NPCs/factions/locations, missing context, and any conflicting or stale sources before drafting the session.
- AE2. **Covers R4, R5, R17.** Given a retrieved NPC note contains a secret identity but no indication whether players know it, when the assistant prepares player-facing material, it labels the secret identity as unknown/needs classification and does not include it in read-aloud text until the DM approves.
- AE3. **Covers R7, R8, R11.** Given the DM provides a one-sentence premise, when the assistant begins planning, it offers a compact session direction or a few alternatives and asks which to expand instead of generating a complete multi-hour session in one pass.
- AE4. **Covers R9, R10.** Given a node with a mysterious chamber, when the assistant expands it, the node includes interactable features and consequences rather than a predetermined solution path disguised as choice.
- AE5. **Covers R13, R14, R15, R16.** Given a room with multiple exits, a red button, and a rusted lever, when the assistant writes read-aloud text, it describes what players see and can interact with without saying “press the button,” revealing hidden mechanics, or mixing DM-only notes into the player-facing copy.
- AE6. **Covers R18, R19.** Given the assistant proposes using an existing NPC in a node, when it explains the proposal, it names the source context it used or labels the connection as an inference/provisional suggestion.
- AE7. **Covers R20.** Given the DM approves a newly invented cult scout for the current session plan, when the assistant later expands another node in the same planning session, it may reuse that scout as approved-for-session material but must not imply the scout has been written back to durable campaign canon.
- AE8. **Covers R21, R22.** Given the DM rejects one proposed node but accepts another, when the assistant continues planning, the accepted node remains in the session outline, the rejected node does not keep reappearing, and the assistant can expand the accepted node without requiring the DM to restate the decision in chat.

---

## Success Criteria

- In a focused prep test, the DM can start from a rough session idea and reach a usable node-based session outline through an iterative assistant loop without needing to manually rewrite the whole output.
- The DM can identify what sources and assumptions the assistant used before generation, and can correct at least one context-pack mistake without restarting the planning flow.
- Important session proposals are labeled as grounded, inferred, provisional, or needs-classification; player-facing output does not include unknown-visibility or DM-only information without approval.
- Read-aloud text passes a table-read review: it is player-perceivable, concise, actionable, non-instructional, and separated from DM-only explanation.
- The resulting session plan contains meaningful player choices: at least some choices affect information, position, risk, cost, or consequence rather than only selecting the next scripted beat.
- A downstream planner can design the MVP without inventing the core product behavior, quality bar, or scope boundaries.

---

## Scope Boundaries

### Deferred for later

- Full native campaign wiki replacement.
- Full canonical fact graph or relationship database.
- Rich player portal and sharing surfaces.
- Native long-term canon editing and promotion workflows beyond session-local approval states and clear manual follow-up labels.
- NPC art/token/profile-picture generation.
- Post-session debrief automation.

### Outside this product's identity

- A fully automated session writer that generates entire sessions without DM feedback.
- A story generator that scripts what players should do or how they should decide.
- A generic campaign wiki with an assistant bolted on but no agentic session-building loop.
- A VTT or combat execution tool competing with battlemap/table execution products.

---

## Key Decisions

- Start with session planning: This is the clearest way to prove whether the assistant can actively build campaign material instead of only storing or policing it.
- Use the existing vault first: The product needs campaign context, but a full native wiki would delay testing the co-builder loop.
- Keep the first understanding layer lightweight and inspectable: Context packs, citations, and explicit assumptions let the system improve without pretending to have a perfect canon graph on day one.
- Treat the vault as candidate context, not infallible truth: messy, stale, conflicting, or unclassified markdown must surface as review states rather than silently becoming grounding.
- Treat read-aloud as a core product quality bar: It is the player-facing perception layer that tells players what they can engage with, not decorative prose.
- Build situations, not scripts: The assistant should create nodes, affordances, clues, pressures, and consequences rather than predetermined story beats.

---

## Dependencies / Assumptions

- The first target user has a reasonably structured markdown campaign vault with identifiable campaign state, session history or timeline context, and entity/thread notes.
- The MVP can begin with read-only vault grounding and explicit provisional labels before supporting durable write-back into a native wiki.
- The DM is willing to review a bounded, targeted context pack before generation if the review controls are quick and concrete.
- Some retrieval, entity resolution, or relationship extraction may be needed during planning, but the requirements do not require a specific mechanism.

---

## Outstanding Questions

### Resolve Before Planning

- None.

### Deferred to Planning

- [Affects R1, R2, R3][Technical] How should the MVP ingest or access the existing vault for local development and later product use?
- [Affects R3, R19][Technical] What is the minimum context-selection mechanism that can reliably produce inspectable session context?
- [Affects R4, R17, R18][Technical] How should outputs visually distinguish canon, player-known facts, secret facts, unknown classification, inferred links, and provisional invention?
- [Affects R13, R14, R15, R16][Needs research] What examples and tests should define good versus bad TTRPG read-aloud text for this product?
- [Affects R21, R22][Technical] What interaction model best keeps the session outline as the primary artifact while preserving useful assistant conversation?
