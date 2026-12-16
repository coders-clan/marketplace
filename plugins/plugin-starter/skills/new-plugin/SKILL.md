---
name: new-plugin
description: Create a new plugin for the Coders Clan marketplace. Use when the user wants to add, scaffold or submit a skill, agent, command, hook or MCP server to the coders-clan/marketplace repository.
---

# Create a Coders Clan plugin

Work in the root of the user's clone of `coders-clan/marketplace`. If `.claude-plugin/marketplace.json` is not there, stop and tell the user to fork and clone the repository first.

1. Ask the user, one question at a time:
   - What the plugin does, in one sentence.
   - Which components it needs: skills, agents, commands, hooks, MCP servers.
   - Their name and GitHub username.
2. Pick a plugin name in kebab-case: lowercase letters, digits and hyphens, starting with a letter or digit. It must not start with `claude-` or `anthropic-` and must not already exist under `plugins/`.
3. Copy `templates/plugin/` to `plugins/<name>/`.
4. Fill in `plugins/<name>/.claude-plugin/plugin.json`: `name`, `version` (start at `1.0.0`), `description`, `author.name`, `author.url` (their GitHub profile), `license`.
5. Rename `skills/my-skill/` to the real skill name and write its `SKILL.md`. Remove component folders the plugin does not use and add the ones it does, following the layout in `CONTRIBUTING.md`.
6. If the plugin uses hooks, scripts, MCP servers or network calls, add a `Security` section to its `README.md` that says what runs, when, and which hosts it contacts.
7. Add an entry to the `plugins` array in `.claude-plugin/marketplace.json` with `name`, `source` set to `./plugins/<name>`, `description`, `category` and `tags`. Keep the array sorted by `name`.
8. Run `claude plugin validate --strict ./plugins/<name>` and `claude plugin validate --strict .` and fix every error and warning.
9. Tell the user the next steps: commit on a new branch, push to their fork, and open a pull request using the template.

Never add secrets, tokens or personal data to any file.
