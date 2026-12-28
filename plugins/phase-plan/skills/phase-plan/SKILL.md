---
name: phase-plan
description: Create a phased implementation plan for a task, saved to docs-claude/plans/. Use when the user runs /phase-plan:phase-plan <task description> or asks to plan a task in phases. Runs a mandatory interactive questions loop before writing the plan, then registers one execution command per phase.
argument-hint: "<task description>"
---

**Task:** $ARGUMENTS

---

Create a phased implementation plan in `docs-claude/plans/` for the task above.

## Plan file naming

Filename: `docs-claude/plans/<name>.plan.md`, with a descriptive kebab-case `<name>` or a ticket key such as `PROJ-123`.

Do not add a date suffix when you create the plan. A name like `<name>_DD-MM-YYYY.plan.md` marks a completed plan: the date is added only after every phase is Completed, by `/phase-plan:phase-execute` on the last phase.

## Plan structure

### 1. Phases with todo checkboxes

Break the work into logical phases, each with checkboxes so progress is visible:

```markdown
### Phase X: [Phase Name]

**Assigned to**: [agent or person]
**Outcome**: [one sentence: what exists once this phase is done]
**Date Started**:
**Status**: [ ] Not Started | [ ] In Progress | [ ] Completed

- [ ] Task 1
- [ ] Task 2
- [ ] Task 3
```

### 2. Completion report at the end of each phase

Filled in when the phase is done, so anyone can see what happened:

```markdown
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
```

### 3. Notes for future phases

```markdown
#### Notes for Future Phases

- **Config changes**: [env vars, settings]
- **New dependencies**: [packages, services]
- **API changes**: [endpoints added or modified]
- **Database changes**: [migrations, schema]
- **Documentation updates needed**:
```

## Questions loop (mandatory before writing the plan)

The questions are an interactive loop, not a one-shot. Do not write the plan until the loop ends.

1. Ask each round through the `AskUserQuestion` tool, never as a plain-text numbered list.
   - The tool takes at most 4 questions per call, so split bigger rounds into several calls. Keep one numbering (`Q1`, `Q2`, ...) across calls so answers stay traceable.
   - Give each question 2 to 4 short options, the recommended one first with `(Recommended)` in its label. Put trade-offs in the option descriptions.
   - Open or confirm-style questions also go through the tool. Its "Other" option covers free text, counter-questions and "choice plus a change" answers.
2. Wait for the answers: picker selections, typed replies, or a mix.
3. Read each numbered answer. It may be:
   - A direct choice, such as `1 - B`
   - A choice with a change, such as `2 - C but add right alignment`
   - A counter-question, such as `3 - what does it mean?`
   - A mix of these in one reply
4. Answer each counter-question clearly. If the answer opens new ambiguity, add new questions to the next round.
5. Restate only the open questions (asked back about, plus new ones), numbered again from 1.
6. Repeat steps 2 to 5 until everything is answered with no counter-questions and you have no new questions.
7. Then summarize the decisions, write the plan, and register the execution commands below.

### Example turn

The user answers:

```
1 - B
2 - C but add right alignment
3 - what does it mean?
```

Record `1 = B` and `2 = C plus right alignment`, explain question 3, and ask only what is still open:

```
Still need to confirm:
1. (was 3) Given the explanation above, do you prefer A or B?
2. (new) Should X also apply to Y?
```

Never write the plan while a question is open.

## After writing the plan: register execution commands

Register one execution command per phase in `docs-claude/plans/commands-execution.md`, so the phases can be run in order by you, a teammate or `/phase-plan:task-queue`.

- If the file does not exist, create it with this first line:
  ```
  TODO command | STATUS
  ```
- If it exists, only append new lines at the end. Never overwrite, reorder or change existing lines.
- One line per phase, in phase order. `<name>` is the plan filename without `.plan.md`.

Line format:

```
claude --model sonnet "/phase-plan:phase-execute <phase> <name>" | NOT STARTED
```

- Sequential phases get one `/phase-plan:phase-execute <N> <name>` line each.
- Phases that are independent and can run together share one `/phase-plan:phase-execute-parallel <a,b,...> <name>` line.
- New lines start as `NOT STARTED`. The executing run updates STATUS: `NOT STARTED`, then `IN-PROGRESS`, then `DONE`.
- Keep the default command without permission-skipping flags. Anyone who wants a different model, effort or permission mode can edit the line.

### Example (plan `i18n-multilang`, 4 phases where 3 and 4 run in parallel)

```
TODO command | STATUS
claude --model sonnet "/phase-plan:phase-execute 1 i18n-multilang" | NOT STARTED
claude --model sonnet "/phase-plan:phase-execute 2 i18n-multilang" | NOT STARTED
claude --model sonnet "/phase-plan:phase-execute-parallel 3,4 i18n-multilang" | NOT STARTED
```

## Usage

```
/phase-plan:phase-plan create refresh token logic in the backend
/phase-plan:phase-plan add user authentication with JWT
/phase-plan:phase-plan integrate a payment gateway
```
