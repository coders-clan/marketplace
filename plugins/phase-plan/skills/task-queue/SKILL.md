---
name: task-queue
description: Build a dependency-ordered task queue (TaskCreate and TaskUpdate) for an existing phase plan or an ad-hoc list of steps, and run it in this conversation strictly in order, or in groups that are explicitly marked as safe to run in parallel, with live progress in the task list. Invoke manually with /phase-plan:task-queue followed by a plan name, a plan file or a list of steps.
argument-hint: "<plan name or file | step list>"
disable-model-invocation: true
---

**Steps:** $ARGUMENTS

---

Turn an ordered set of steps into a chain of tracked tasks, then work through the chain one unblocked task at a time, checking each one before moving on.

## Step 1: Plan mode or step mode

`$ARGUMENTS` is resolved the same way `/phase-plan:phase-execute` resolves a plan: a bare name (`PROJ-123`) or a full filename (`PROJ-123.plan.md`).

- **Plan mode**: `$ARGUMENTS` is empty, or names an existing `docs-claude/plans/<name>.plan.md`.
  - Empty: use the single active plan under `docs-claude/plans/` (the `*.plan.md` without a date suffix). If there are several, ask which one.
  - Otherwise use the matching `*.plan.md`.
- **Step mode**: `$ARGUMENTS` does not name a plan. Treat it as an ordered list of steps: a numbered list, bullets or free text.

## Step 2: Get the ordered, grouped steps

### Plan mode

- Read `docs-claude/plans/commands-execution.md`.
- Keep the lines whose command names the resolved plan and whose STATUS is not `DONE`.
- Each line is already one unit, in file order. A `/phase-plan:phase-execute N <name>` line is one phase. A `/phase-plan:phase-execute-parallel a,b,c <name>` line is a group that `/phase-plan:phase-plan` registered as safe to run together. Do not work out grouping from the plan file itself, because it does not record which phases are parallel-safe.
- If a matching line is `IN-PROGRESS` rather than `NOT STARTED`, tell the user before queuing it: a previous run may still be working on it, or may have stopped halfway.
- If the file is missing, or no matching lines are left, tell the user there is nothing to queue and stop.

### Step mode

- Parse `$ARGUMENTS` into an ordered list of steps.
- Put steps in one group only when the user explicitly marked them as parallel-safe, for example with comma-grouped numbers like `3,4`, "(parallel with 2)" or "these can run together". Never infer it from the content. Without an explicit mark, keep the list strictly sequential.

## Step 3: Build the queue

1. `TaskCreate` one task per group or step, in order. Put the exact command (plan mode) or step text (step mode) in the description, with a short imperative subject.
2. For every task after the first, `TaskUpdate` it with `addBlockedBy` set to the previous task's id, so each one waits for the one before it.
3. `TaskUpdate` the first task to `in_progress`.

## Step 4: Work through the queue

1. Start the task that is in progress:
   - **Plan mode**: run the line's phase in this conversation by following `/phase-plan:phase-execute` for a single phase, or `/phase-plan:phase-execute-parallel` for a group, with the same phase numbers and plan name as the line. Those skills update the line's STATUS themselves.
   - **Step mode**: do the step yourself, or hand it to a subagent when the step is naturally separate work.
2. Check before marking it complete:
   - **Plan mode**: confirm the line in `commands-execution.md` is now `DONE`. If it is not, treat the task as failed.
   - **Step mode**: check the concrete result the step promises, such as a file that exists, a command that exits 0 or tests that pass.
3. Once checked, `TaskUpdate` the task to `completed`, find the next unblocked task with `TaskList`, and repeat.
4. On a failure, leave the task `in_progress`, stop the chain, and tell the user what failed. Never mark a failed step `completed` to keep the queue moving.

## Important

- This skill itself never edits `commands-execution.md` or any `*.plan.md`. The execute skills own `commands-execution.md`, and `/phase-plan:phase-plan` owns the plan files.
- Create one task per group, not per phase number: a parallel line stays one task, just as `/phase-plan:phase-execute-parallel` treats it as one unit of work.
- It is manual only (`disable-model-invocation: true`), because the planning and execute skills already trigger on general multi-phase requests.

## Usage

```
/phase-plan:task-queue                    # queue the active plan's remaining lines
/phase-plan:task-queue i18n-multilang     # queue that plan's remaining lines
/phase-plan:task-queue PROJ-123.plan.md   # same, full filename

/phase-plan:task-queue
1. Set up the database schema
2. Add the API endpoint (parallel with 3)
3. Add the UI form (parallel with 2)
4. Wire up the tests
```
