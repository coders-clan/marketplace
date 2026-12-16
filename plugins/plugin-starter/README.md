# Plugin Starter

Scaffolds a new plugin for the Coders Clan marketplace.

## Install

```
/plugin marketplace add coders-clan/marketplace
/plugin install plugin-starter@coders-clan
```

## Use

Inside a clone of your fork of `coders-clan/marketplace`, run:

```
/plugin-starter:new-plugin
```

Claude asks what your plugin does, creates `plugins/<name>/` from the template, adds the entry to `.claude-plugin/marketplace.json` and runs `claude plugin validate --strict` on the result.

## Components

| Type | Name | What it does |
| - | - | - |
| Skill | `new-plugin` | Creates a plugin folder and marketplace entry |

No hooks, MCP servers, scripts or network access.
