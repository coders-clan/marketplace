---
name: phase-execute-parallel
description: Run several phases of a plan in parallel. Use when the user runs /phase-plan:phase-execute-parallel <phase-numbers> [plan-file] or asks to execute several plan phases at once. Launches each phase as a parallel subagent, then simplifies the changed code.
argument-hint: "<phase-numbers> [plan-file]"
---

Execute phases $1 in parallel.

## Target plan (optional)

- `$2` (optional): the plan to load from `docs-claude/plans/`.
  - Accepts a bare name (`PROJ-123`) or a full filename (`PROJ-123.plan.md`). Resolve it to the matching `*.plan.md` under `docs-claude/plans/`.
  - If omitted, use the single active plan under `docs-claude/plans/` (the `*.plan.md` without a date suffix). If there are several, ask which one.
  - Load it first and treat it as the source of truth for all phases.

## Phase execution

- **Set the execution status to IN-PROGRESS first**, before any work. In `docs-claude/plans/commands-execution.md`, find the `/phase-plan:phase-execute-parallel $1 <name>` line for the resolved `<name>` and set its STATUS to `IN-PROGRESS`. If the phases were registered on separate `/phase-plan:phase-execute <phase> <name>` lines, mark each of them. If the file or a line is missing, skip this step. Never create lines here.
- Fill in today's date as Date Started on each phase.
- Parse the comma-separated phase numbers, such as `1,2` or `1,2,3`.
- Create a todo checklist covering all the phases.
- Launch each phase as its own subagent, in parallel. Give each one the plan file, its phase number, and the rule that it writes only to its own phase section.
- Check which tasks are already implemented, and build on them.
- Mark tasks as they complete, and record who worked on each phase and the date.
- When the phases are past phase 1, assume the earlier phases are done and that the plan file has everything needed.
- Write results into the plan file itself. Do not create other files in `docs-claude/plans/`.
- At the end, note any issues or blockers for the next phase.

## After all parallel phases are done

1. **Simplify the changes.** Run `/simplify` on every file created or changed in these phases. If the `code-simplifier` plugin is installed, you can use its `code-simplifier:code-simplifier` agent instead. Do not skip this step.

2. **If the last phase of the plan was among them**, rename the plan file to mark it completed, exactly as `/phase-plan:phase-execute` describes: insert `_<dd-mm-yyyy>` before `.plan.md`, with `git mv` for a tracked file, and never twice.

3. **Set the execution status to DONE last**, on the same line or lines you set to `IN-PROGRESS`, once everything above has succeeded. If the file or line is missing, skip.

## Usage

```
/phase-plan:phase-execute-parallel 1,2            # phases 1 and 2 of the active plan
/phase-plan:phase-execute-parallel 1,2,3          # phases 1, 2 and 3
/phase-plan:phase-execute-parallel 1,2 PROJ-123   # phases 1 and 2 of docs-claude/plans/PROJ-123.plan.md
```
