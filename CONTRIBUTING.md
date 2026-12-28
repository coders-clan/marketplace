# Contributing a plugin

[עברית](CONTRIBUTING.he.md)

Thanks for sharing your work with Coders Clan. This guide covers what a plugin needs and how it gets approved.

## What you can submit

Any Claude Code plugin component:

- **Skills**: `skills/<skill-name>/SKILL.md`
- **Agents**: `agents/<agent-name>.md`
- **Commands**: `commands/<command-name>.md`
- **Hooks**: `hooks/hooks.json`
- **MCP servers**: `.mcp.json`
- **Executables**: `bin/`

Plugins with hooks, MCP servers, scripts or network access are welcome. They get a closer review, so describe them fully in the README.

## Layout

```
plugins/<plugin-name>/
├── .claude-plugin/
│   └── plugin.json
├── README.md
├── skills/
│   └── <skill-name>/
│       └── SKILL.md
├── agents/
├── commands/
├── hooks/
│   └── hooks.json
└── .mcp.json
```

Keep only the folders your plugin uses. Copy [templates/plugin](templates/plugin) to start, or run `/plugin-starter:new-plugin`.

## Requirements

1. **Name**: kebab-case, lowercase letters, digits and hyphens. It must not start with `claude-` or `anthropic-`. The folder name, the `name` in `plugin.json` and the marketplace entry name are the same.
2. **plugin.json**: `name`, `version` (such as `1.0.0`), `description`, `author.name` and `license`.
3. **README.md**: what the plugin does, how to use it, and a table of its components.
4. **Security section** in the README when the plugin has hooks, scripts, executables, MCP servers or network calls: what runs, when it runs, and every host it contacts.
5. **Marketplace entry** in `.claude-plugin/marketplace.json`, with `source` set to `./plugins/<plugin-name>`. Keep the array sorted by name.
6. **One plugin per pull request**, and no changes to other files in the same pull request.
7. **No secrets or personal data.** If a plugin needs a token, ask for it through `userConfig` with `"sensitive": true`.
8. **Your own work.** Do not copy content you do not have the right to share. To suggest someone else's plugin, see Community picks below.

## Test locally

```
claude plugin validate --strict ./plugins/<plugin-name>
claude plugin validate --strict .
claude plugin marketplace add ./
claude plugin install <plugin-name>@coders-clan
```

Start a new Claude Code session and try every skill and command.

## Review

1. **Validate** checks the structure. Fix anything it reports.
2. **Claude Review** reads every changed file and leaves inline comments for security, prompt injection, honesty and quality issues. Push fixes to the same branch and Claude reviews again.
3. When Claude approves, a member of the **Coders Clan Founders** team reviews and merges. Both approvals are required.

## Community picks

The founders can also list a popular plugin by another author. A pick is not copied into this repository: its marketplace entry points to the original repository with a `github` or `git-subdir` source, pinned to the full commit `sha` that was reviewed, and it credits the original `author`, `license` and `repository`. To suggest one, open an issue with a link and why it helps. Updating a pick to a newer commit is a new pull request and a new review of the code at that commit.

## Updating your plugin

Open a new pull request that changes only your plugin folder and bumps `version` in `plugin.json`. It goes through the same review.
