---
name: phase-execute
description: Run one numbered phase of a plan from docs-claude/plans/. Use when the user runs /phase-plan:phase-execute <phase-number> [plan-file] or asks to execute or run a phase of a plan. Tracks todos, updates the execution status, and simplifies the changed code at the end.
argument-hint: "<phase-number> [plan-file]"
---

Execute Phase $1.

## Target plan (optional)

- `$2` (optional): the plan to load from `docs-claude/plans/`.
  - Accepts a bare name (`PROJ-123`) or a full filename (`PROJ-123.plan.md`). Resolve it to the matching `*.plan.md` under `docs-claude/plans/`.
  - If omitted, use the single active plan under `docs-claude/plans/` (the `*.plan.md` without a date suffix). If there are several, ask which one.
  - Load it first and treat it as the source of truth for this phase.

## Phase execution

- **Set the execution status to IN-PROGRESS first**, before any work. In `docs-claude/plans/commands-execution.md` (created by `/phase-plan:phase-plan`, header `TODO command | STATUS`, statuses `NOT STARTED`, `IN-PROGRESS`, `DONE`), find the line whose command is `/phase-plan:phase-execute $1 <name>`, or a `/phase-plan:phase-execute-parallel ...` line that includes phase $1, for the resolved `<name>`, and set its STATUS to `IN-PROGRESS`. If the file or line is missing, skip this step. Never create lines here: `/phase-plan:phase-plan` owns them.
- Fill in today's date as Date Started.
- Create a todo checklist for this phase.
- Check which tasks are already implemented, and build on them.
- Mark tasks as you complete them.
- Record who worked on the phase (agent or person) and the date.
- When the phase is past phase 1, assume the earlier phases are done and that the plan file has everything you need.
- Write results into the plan file itself: the checkboxes, the status, the completion report and the notes for future phases. Do not create other files in `docs-claude/plans/`.
- At the end, note any issues or blockers for the next phase.

## After the phase work

1. **Simplify the changes.** Run `/simplify` on every file created or changed in this phase. If the `code-simplifier` plugin is installed, you can use its `code-simplifier:code-simplifier` agent instead. Do not skip this step.

2. **If this was the last phase of the plan**, rename the plan file to mark it completed:
   - Confirm there are no phases after the one just completed.
   - Insert today's date as `_<dd-mm-yyyy>` before `.plan.md`, for example `PROJ-123.plan.md` becomes `PROJ-123_18-05-2026.plan.md`. Dashes are used because `/` cannot appear in a filename.
   - Use `git mv` if the file is tracked, otherwise `mv`.
   - Do not rename a file that already has a date suffix.

3. **Set the execution status to DONE last**, on the same line you set to `IN-PROGRESS`, once the phase and the steps above have succeeded. If the file or line is missing, skip.

## Usage

```
/phase-plan:phase-execute 1               # phase 1 of the active plan
/phase-plan:phase-execute 2               # phase 2 of the active plan
/phase-plan:phase-execute 1 PROJ-123      # phase 1 of docs-claude/plans/PROJ-123.plan.md
/phase-plan:phase-execute 2 i18n.plan.md  # phase 2 of docs-claude/plans/i18n.plan.md
```
