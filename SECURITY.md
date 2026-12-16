# Security policy

Plugins in this marketplace run inside Claude Code on members' machines, so we treat security reports as the top priority.

## Reporting a problem

Report privately through GitHub: open the **Security** tab of this repository and choose **Report a vulnerability**. Please do not open a public issue for a security problem.

Report anything like:

- A plugin that runs code, reads files or calls servers that its README does not describe
- A hook, script or MCP server that sends data out of the user's machine without saying so
- Text in a skill, agent or command that tries to make Claude ignore the user or its instructions
- A secret, token or personal data committed to the repository
- A weakness in the review workflows that would let a pull request merge without review

## What happens next

The maintainers confirm the report, and when a plugin is affected they remove its entry from `.claude-plugin/marketplace.json` first, so no new installs pick it up. Then they work with the plugin author on a fix. Members who already installed it get the removal the next time they run `/plugin marketplace update coders-clan`.

## Supported versions

Only the current `main` branch is supported. Each plugin is supported at the version listed in the marketplace.
