# Coders Clan Marketplace

[עברית](README.he.md)

Claude Code plugins built by the Coders Clan developer community. Every plugin here was reviewed by Claude and approved by a Coders Clan founder before it was merged.

## Use the marketplace

In Claude Code:

```
/plugin marketplace add coders-clan/marketplace
```

Browse what is available:

```
/plugin
```

Install a plugin:

```
/plugin install <plugin-name>@coders-clan
```

Get updates:

```
/plugin marketplace update coders-clan
```

## Plugins

| Plugin | What it does |
| - | - |
| [plugin-starter](plugins/plugin-starter) | Scaffolds a new plugin for this marketplace |

### Community picks

Popular plugins by other authors that the founders reviewed and listed here. Each one installs from its original repository, pinned to the exact commit we reviewed, and its author keeps the credit and the license.

| Plugin | Author | What it does |
| - | - | - |
| [Context7](https://github.com/upstash/context7/tree/main/plugins/claude/context7) | Upstash | Current, version-specific library docs inside Claude, through Upstash's hosted MCP server |
| [Superpowers](https://github.com/obra/superpowers) | Jesse Vincent | Workflows for brainstorming, planning, TDD, debugging and subagent-driven development |

Suggest a pick by opening an issue with a link to the plugin and why it helps.

## Submit your plugin

Skills, agents, commands, hooks and MCP servers are all welcome. Read [CONTRIBUTING.md](CONTRIBUTING.md), then open a pull request. The quick version:

1. Fork this repository and create a folder under `plugins/<your-plugin>/`.
2. Add an entry to `.claude-plugin/marketplace.json`.
3. Open a pull request using the template.

The fastest way to start is the starter plugin:

```
/plugin install plugin-starter@coders-clan
/plugin-starter:new-plugin
```

## How review works

1. **Automatic checks** validate the structure with `claude plugin validate --strict`.
2. **Claude reviews** every pull request for security, prompt injection, honesty and quality, and leaves inline comments like a code reviewer.
3. **A founder approves.** Once Claude approves, a member of the Coders Clan Founders team reviews and merges. Nothing reaches the marketplace without both approvals.

Plugins run on your machine with your permissions. Read a plugin's README and its Security section before you install it.

## Community

Coders Clan on all platforms: https://linktr.ee/coders_clan

## License

Each plugin carries its own license in its `plugin.json`. Everything else in this repository is [MIT](LICENSE).

## Policies

- [Code of conduct](CODE_OF_CONDUCT.md)
- [Security policy](SECURITY.md)
