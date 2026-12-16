# Maintainer setup

One-time setup for `coders-clan/marketplace`.

## Secrets and variables

- Actions secret `ANTHROPIC_API_KEY`: a Claude API key for the review workflow. To bill a Claude subscription instead, add `CLAUDE_CODE_OAUTH_TOKEN` from `claude setup-token` and change `anthropic_api_key` to `claude_code_oauth_token` in `.github/workflows/claude-review.yml`.
- Actions variable `MARKETPLACE_MAINTAINER`: the GitHub username that gets the review request after Claude approves.

## Branch protection on main

- Require a pull request before merging, with 1 approval
- Require review from Code Owners
- Dismiss stale approvals when new commits are pushed
- Require approval of the most recent reviewable push
- Require status checks to pass: `validate` and `review`
- Require branches to be up to date before merging
- Block force pushes and deletions

## Actions settings

- Validate runs on `pull_request`, so runs from first-time contributors may wait for a maintainer to approve them in the Actions tab. Claude Review uses `pull_request_target`, runs the workflow file from main, and does not wait for that approval.
- Workflow permissions: read repository contents by default.

## Review flow

1. A member opens a pull request.
2. Validate and Claude Review run.
3. Claude leaves inline comments. When it approves, it requests a review from `MARKETPLACE_MAINTAINER` and mentions them.
4. The maintainer reviews and merges.
