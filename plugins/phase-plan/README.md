# Phase Plan

A way of working with Claude Code in phases: clarify the task first, write a plan of numbered phases with checklists, then run the phases one at a time or in parallel and keep a record of what each one did.

## Install

```
/plugin marketplace add coders-clan/marketplace
/plugin install phase-plan@coders-clan
```

## Skills

| Command | What it does |
| - | - |
| `/phase-plan:phase-plan <task>` | Asks clarifying questions in rounds until nothing is open, then writes `docs-claude/plans/<name>.plan.md` and one execution line per phase in `docs-claude/plans/commands-execution.md` |
| `/phase-plan:phase-execute <phase> [plan]` | Runs one phase: todo list, status updates, completion report, and a `/simplify` pass on the changed files |
| `/phase-plan:phase-execute-parallel <a,b> [plan]` | Runs several independent phases at once, each in its own subagent |
| `/phase-plan:phase-plan-patch <add\|insert\|edit> ...` | Changes a plan later: append a phase, insert one and renumber the rest, or edit one phase |
| `/phase-plan:task-queue [plan \| steps]` | Turns the remaining phases, or any list of steps, into a tracked task queue and works through it in this conversation |

## How a plan looks

Each phase has an owner, a one-line outcome, a status, a checklist, a completion report and notes for later phases. `commands-execution.md` keeps the run order and the status of every phase (`NOT STARTED`, `IN-PROGRESS`, `DONE`). When the last phase is done, the plan file gets the completion date in its name, for example `checkout-redesign_18-05-2026.plan.md`.

## Example

```
/phase-plan:phase-plan add refresh tokens to the backend auth
/phase-plan:phase-execute 1
/phase-plan:phase-execute-parallel 2,3
/phase-plan:phase-plan-patch add production readiness: monitoring and rollback
/phase-plan:task-queue
```

## Security

- Instructions only: no hooks, MCP servers, scripts or network calls.
- The skills write only inside `docs-claude/plans/` and, during a phase, the code that the phase changes.
- The execution lines it writes are plain `claude --model sonnet "..."` commands, with no permission-skipping flags. Edit them if you want another model or permission mode.
- `/simplify` is built into Claude Code. The optional `code-simplifier` agent comes from Anthropic's `code-simplifier` plugin, if you have it.

## License

MIT
