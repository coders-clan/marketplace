# Maintainer setup

One-time setup for `coders-clan/marketplace`. Most of it needs the repository to be public, because branch rules, secret scanning and GitHub Pages on a private repository need a paid plan.

## 1. Visibility

Settings > General > Danger Zone > Change visibility > Public.

## 2. Secrets and variables

Settings > Secrets and variables > Actions.

- Secret `ANTHROPIC_API_KEY`: a Claude API key for the review workflow. To bill a Claude subscription instead, add `CLAUDE_CODE_OAUTH_TOKEN` from `claude setup-token` and change `anthropic_api_key` to `claude_code_oauth_token` in `.github/workflows/claude-review.yml`.
- Team `@coders-clan/coders-clan-founders`: owns every file through `.github/CODEOWNERS`, gets the review request after Claude approves, and one approval from a member is required to merge. Add or remove founders on the team page at https://github.com/orgs/coders-clan/teams/coders-clan-founders. The team needs Write or Maintain access to this repo.
- Variable `MARKETPLACE_MAINTAINER` (optional): a GitHub username that gets the review request if requesting the team fails.

## 3. Protect main

Settings > Rules > Rulesets > New ruleset > Import a ruleset, and choose `.github/rulesets/main.json`. It:

- Blocks deleting main and force pushes, and keeps history linear
- Requires a pull request with 1 approval from a code owner
- Dismisses approvals when new commits are pushed, and requires approval of the latest push
- Requires all review conversations to be resolved
- Allows squash merges only
- Lets repository admins bypass at any time, so they can push to main directly and merge their own pull requests
- Lets repository admins bypass only through a pull request, so a maintainer's own pull requests can still merge

## 4. General settings

Settings > General.

- Pull requests: allow squash merging only, turn on "Always suggest updating pull request branches" and "Automatically delete head branches"
- Features: turn off Wikis and Projects if they are not used

## 5. Actions

Settings > Actions > General.

- Actions permissions: allow actions created by GitHub and verified creators, plus `anthropics/claude-code-action`
- Fork pull request workflows from outside collaborators: require approval for all outside collaborators
- Workflow permissions: read repository contents and packages permissions, and do not allow GitHub Actions to create or approve pull requests

Validate runs on `pull_request`, so runs from outside contributors wait for a maintainer to approve them in the Actions tab. Claude Review uses `pull_request_target`, runs the workflow file from main, and does not wait for that approval.

## 6. Security

Settings > Advanced Security (Code security on older layouts).

- Private vulnerability reporting: on, so `SECURITY.md` works
- Dependabot alerts and security updates: on. `.github/dependabot.yml` keeps the workflow actions up to date
- Secret scanning and push protection: on

## 7. Landing page

The page in `site/` is built from `.claude-plugin/marketplace.json` and each plugin's files by `scripts/build-site.mjs`, and deployed by `.github/workflows/pages.yml` on every change to main.

1. Settings > Pages > Build and deployment > Source: GitHub Actions.
2. Run the Pages workflow once from the Actions tab.
3. Custom domain: add a DNS `CNAME` record for the subdomain (for example `marketplace`) pointing to `coders-clan.github.io`, then enter the full domain under Settings > Pages > Custom domain and turn on Enforce HTTPS once the certificate is ready. On Cloudflare, keep the record DNS only (grey cloud) until the certificate is issued. A Cloudflare Tunnel is not needed for GitHub Pages.
4. Optional: verify the domain under the organization's Settings > Pages, so no one else can use it with GitHub Pages.

## Review flow

1. A member opens a pull request.
2. Validate and Claude Review run.
3. Claude leaves inline comments. When it approves, it requests a review from the Coders Clan Founders team and mentions it.
4. A founder reviews and merges.

## Adding a community pick

1. Read the plugin's code at the commit you plan to list: hooks, scripts, MCP servers, `bin/`, and anything that calls the network.
2. Add an entry with a `github` or `git-subdir` source and the full 40-character `sha` of that commit. Add `author`, `license`, `repository` and a description.
3. Install it from the branch with `/plugin marketplace add ./` and `/plugin install <name>@coders-clan` to confirm it loads.
4. Validate lists every new or moved pick with a link to the pinned code, so the reviewing founder can read the same commit.
