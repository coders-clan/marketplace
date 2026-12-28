---
name: phase-plan-patch
description: Change an existing phased plan in docs-claude/plans/. Append a new phase at the end, insert a new phase between two phases (renumbering the rest), or edit one phase in place. Phase numbers always stay whole (1, 2, 3), never dotted. Use when the user runs /phase-plan:phase-plan-patch <add|insert|edit> ... or asks to add, insert, amend, extend or change a phase in an existing plan.
argument-hint: "<add | insert <after-phase> | edit <phase>> [plan-file] <description>"
---

Change an existing plan: $ARGUMENTS

Every plan keeps a flat, whole-number phase list (Phase 1, Phase 2, Phase 3). This skill never creates dotted phases such as 2.1: they fall outside the execution order, `commands-execution.md` cannot address them, and `/phase-plan:phase-execute` cannot run them.

## Operations

### add: append a phase at the end

`/phase-plan:phase-plan-patch add [plan-file] <description>`

- The new phase gets the next number (last phase + 1).
- No existing phase changes.
- Append one execute line for it after this plan's last line in `commands-execution.md`.

### insert: add a phase between two phases

`/phase-plan:phase-plan-patch insert <after-phase> [plan-file] <description>`

- The new phase becomes `<after-phase> + 1`. `insert 0` puts it first.
- Every later phase moves up by one. Renumber their headings, their `#### Phase X Completion Report` headings, and every cross-reference in the plan, such as "depends on Phase 4" or execution-order notes.
- Update `commands-execution.md` the same way, as described below.
- Refuse to insert before a phase that is In Progress or Completed, because renumbering would break a running or finished execution and its records. Tell the user, and suggest `add` or inserting after that phase.

### edit: change one phase in place

`/phase-plan:phase-plan-patch edit <phase> [plan-file] <description>`

- Change only that phase: add, remove or reword tasks, change **Assigned to**, update its notes for future phases.
- Never renumber anything and never touch other phases, except to fix a cross-reference the edit makes wrong.
- If the phase is Completed, add new tasks as unchecked boxes and set its status back to In Progress, so the extra work runs and stays visible. Leave checked boxes and the filled completion report as they are.
- Leave `commands-execution.md` alone, except to reset the phase's line from `DONE` to `NOT STARTED` when the edit adds work to a completed phase.

## Choosing the plan file

`[plan-file]` is the plan's name, as used by `/phase-plan:phase-execute`, for example `checkout-redesign` for `docs-claude/plans/checkout-redesign.plan.md`. If it is omitted:

1. If only one plan in `docs-claude/plans/` has phases that are not Completed, use it.
2. Otherwise ask which plan, listing the candidates.

## New phase content

A phase created by `add` or `insert` uses the same structure `/phase-plan:phase-plan` writes:

```markdown
### Phase X: [Phase Name]

**Assigned to**: [agent or person]
**Outcome**: [one sentence: what exists once this phase is done]
**Date Started**:
**Status**: [ ] Not Started | [ ] In Progress | [ ] Completed

- [ ] Task 1
- [ ] Task 2

#### Phase X Completion Report

| Question | Response |
| ---------------------------------------- | -------- |
| What was implemented? | |
| Were there any deviations from the plan? | |
| Issues/blockers encountered? | |
| How were issues resolved? | |
| Any technical debt introduced? | |
| Recommendations for next phase? | |

**Completed by**:
**Date Completed**:

#### Notes for Future Phases

- **Config changes**:
- **New dependencies**:
- **API changes**:
- **Database changes**:
- **Documentation updates needed**:
```

Read the surrounding phases first so the new one fits: keep the same task size, state what it depends on, and if the project defines agents, pick the owner from them. If the description leaves real ambiguity (scope, owner, where it sits in the order), ask through `AskUserQuestion` before writing. Do not run the full questions loop of `/phase-plan:phase-plan`.

## Updating commands-execution.md

Only touch lines whose plan argument is this plan's name. Never reorder, rewrite or remove another plan's lines.

- **add**: append `claude --model sonnet "/phase-plan:phase-execute <N> <name>" | NOT STARTED` after this plan's last line.
- **insert**: in this plan's lines, add 1 to every phase number greater than `<after-phase>`, inside `phase-execute <N>` and inside `phase-execute-parallel <a,b,...>` lists, keeping each line's STATUS. Then add the new phase's `NOT STARTED` line right after the line that contains `<after-phase>`. If the new phase could run alongside a neighbour, tell the user rather than merging it into a parallel line yourself.
- **edit**: no change, except resetting a `DONE` line as described above.

If the file or this plan's lines are missing, create the lines in phase order with status `NOT STARTED`, using the header `TODO command | STATUS` when the file does not exist.

## Steps

1. Parse the operation, the phase number (for `insert` and `edit`) and the optional plan file from `$ARGUMENTS`. If the operation is missing or unclear, explain the three operations and ask which one is meant.
2. Read the whole plan and this plan's lines in `commands-execution.md`.
3. Check the guards: the phase number exists, and no In Progress or Completed phase would be renumbered.
4. Apply the change to the plan, then to `commands-execution.md`.
5. Re-read both files and confirm: phase headings run 1 to N with no gaps or duplicates, every completion-report heading matches its phase, and every phase has exactly one execute line, alone or inside a parallel group.
6. Report what changed in one or two lines, naming the new or edited phase and any renumbering. Do not print the plan.

## Usage

```
/phase-plan:phase-plan-patch add checkout-redesign production readiness: monitoring, backups, rollback plan
/phase-plan:phase-plan-patch insert 2 checkout-redesign end-to-end slice: one product, pay, fake confirmation
/phase-plan:phase-plan-patch edit 1 checkout-redesign create only the core tables, move the rest to their phases
```
