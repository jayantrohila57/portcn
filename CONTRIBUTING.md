# Contributing to portcn

Thanks for helping improve Portcn. The published `v0.7.0` CLI is a read-only, Linux-first local service inspection tool. Process termination and service lifecycle management are not implemented.

## Requirements and setup

- Node.js 24 or later
- pnpm 12.3.4 (`corepack enable` can provide pnpm)
- Docker Engine with the Compose plugin (optional, for packaged CLI image checks)
- Linux is the initial target for future CLI functionality; the docs app can be developed on supported Node.js platforms.

The canonical [product vision](PRODUCT-VISION.md) governs scope; material changes require owner approval. Complete one roadmap phase at a time, with evidence and owner review before the next. The capability summary and ordered Linux-first plan are in [`PRODUCT-ROADMAP.md`](PRODUCT-ROADMAP.md); GitHub issue acceptance criteria and status labels are authoritative. Complete the repository reconciliation and have the owner review the updated roadmap before starting another product feature. Preserve the current limited macOS listener implementation without expanding it. Defer Windows and further standalone distribution work until the Linux product is complete.

```sh
git clone https://github.com/jayantrohila57/portcn.git
cd portcn
git switch dev
pnpm install --frozen-lockfile
pnpm build
pnpm test
node apps/cli/dist/index.js --help
```

Run CLI commands with Node from the build output, or use the optional Docker image workflow. Read the applicable `AGENTS.md` files before editing.

For Fumadocs-only work, use `pnpm dev`; the docs app runs at `http://localhost:3000`.

## Required task lifecycle

1. Use the existing checkout only, with one coding task at a time. Inspect the working tree and existing branches and PRs; preserve unfinished work. Run `node scripts/task-lifecycle.mjs start feat/example` from clean `dev` to fetch, fast-forward, and create the task branch. Never edit directly on `main` or `dev`.
2. Create a task branch from `dev`: `feat/<name>`, `fix/<name>`, `refactor/<name>`, `chore/<name>`, `docs/<name>`, `test/<name>`, `build/<name>`, `ci/<name>`, or `perf/<name>`.
3. Before coding, identify affected documentation. Documentation is required in the same task and PR for changes to features, fixes, refactors, architecture, dependencies, configuration, commands, packages, Docker, workflows, security, or contributor processes. Update Fumadocs alongside the change and verify examples against actual code and commands. If no docs apply, write `No documentation change required: <specific explanation>` in the PR. CI checks for a Fumadocs page or this explanation; reviewers must assess whether it is accurate. Do not bypass failures or rewrite published history.
4. Use Conventional Commits for every commit and PR title, e.g. `feat(cli): discover listening ports`, `fix(core): reject invalid ports`, `perf(cli): reduce scan overhead`, or `docs: clarify setup`. Add `!` or a `BREAKING CHANGE:` footer for breaking changes. Do not use narrative subjects. Add release-note categories to PR descriptions: Features, Fixes, Improvements, Performance, Breaking changes, or Documentation; identify affected packages. `feat` and breaking changes advance the minor version before 1.0.0; `fix` and `perf` advance patch unless marked breaking. Non-release types do not bump versions.
5. Open the task PR to `dev`, with a summary, affected packages, release-note category, documentation summary listing changed pages (or justified `No documentation change required`), and checks. Use the Conventional PR title as the squash commit title. Routine task pushes and merges into `dev` are authorized after required checks pass. Before committing, run `node scripts/task-lifecycle.mjs changelog "feat(cli): describe the change" <issue-number>` when an issue exists, and review the categorized `CHANGELOG.md` entry. After committing and running checks, run `node scripts/task-lifecycle.mjs submit "feat(cli): describe the change" /path/to/pr-body.md`. It pushes, creates or reuses a PR and requests auto-merge; resolve failures without bypassing protection. After the PR merges, run `node scripts/task-lifecycle.mjs finish` on the clean task branch to verify the merge and update local `dev`. It deletes only that verified local branch. Preserve blocked work and report the reason.
6. Report current branch, status, checks, PR target, and remaining steps.

Task PRs may come from contributor forks, but must use the approved branch pattern, target `dev`, and pass the same Conventional Commit, changelog, documentation, and validation checks. The `main-to-dev-sync` branch targets `dev`. The only PR routes to `main` are a same-repository `dev` promotion and a verified Release Please PR created by `github-actions[bot]` from the configured release branch. CI validates actual base/head repositories and branches, Conventional PR titles and commit headers, plus bot identity; titles do not grant a route exception. Branch policy runs on PR events only; pushes to `dev` and `main` still run full validation.

Test-only changes under `apps/cli/test` and `packages/core/test` are release-excluded and leave the user-facing changelog unchanged; a product behavior change still requires its applicable entry.

## Checks

```sh
pnpm lint
pnpm format:check
pnpm check-types
pnpm test
pnpm build
pnpm package:check
pnpm boundaries:check
pnpm release:check
pnpm docs:check
```

These commands run directly in the workspace. Optional Docker Compose commands build and smoke-test the packaged CLI image; CI does not use Docker.

Husky runs staged Biome checks and the full workspace suite before a commit; Commitlint validates the message before the commit is created. Pushes do not run a local validation hook. GitHub Actions runs the workspace checks directly on its runner with hooks disabled.

## Promotion and releases

A single completed feature or fix can qualify for a release; do not wait for a task-count threshold. Prepare a promotion when the SemVer preview identifies a meaningful version bump; docs-only and maintenance-only changes do not qualify. Create a Conventional title PR from `dev` to `main` (for example, `chore(main): promote validated changes`) that preserves task commits (do not squash the promotion). Summarize changes since the last release under Features, Fixes, Improvements, Performance, Breaking changes, Documentation, and affected packages. Run full integration checks. Merge only after the authorized repository owner explicitly approves.

Release Please runs only after changes reach `main`. It is the authority for versions, manifest, tags, and GitHub Releases. `CHANGELOG.md` is the canonical Keep a Changelog history rendered by `/whats-new`; Release Please must not create a competing changelog. Follow the canonical [release runbook](apps/docs/content/docs/releases/index.mdx) for SemVer, tag resolution, package tarball checks, npm Trusted Publishing, GitHub Packages, retries, and recovery; do not duplicate or contradict that procedure here.

Before the owner approves a Release Please PR, run `node scripts/generate-release-notes.mjs <new-version> <previous-version> "<meaningful release title>"` on its candidate branch, review the IST dated Keep a Changelog section, and commit it there so required checks validate the final candidate. `GITHUB_TOKEN` cannot trigger follow-up PR checks for that commit. The owner must review the release PR, canonical `CHANGELOG.md` section, matching version files, and passing CI, then explicitly authorize merging it. Version headings use `## [X.Y.Z] - YYYY-MM-DD` with IST dates, issue links where available, and version comparison links. Use the six Keep a Changelog categories. Do not edit versions manually, create/move/delete tags, or publish a GitHub Release/npm package during setup. Preserve every existing tag; correct mistakes by fixing forward. After release, open an explicit `main-to-dev-sync` PR from `main` back to `dev` and merge after checks pass.

GitHub rulesets must require PRs and passing `branch-policy` and `validate` checks on `dev` and `main`, block direct pushes, deletion, and force pushes, and require zero approvals so a solo owner can merge. Use no bypass actors; Release Please PRs must pass the same required checks. Configure the GitHub settings from the repository owner account; repository CI alone cannot establish these rulesets.

The Release Please workflow uses a `GITHUB_TOKEN` with write access limited to contents, issues, and pull requests. Repository Actions settings must permit workflow PR creation. GitHub may hold the resulting PR checks for an owner to approve; approve the workflow run from the PR page, or configure a repository-scoped GitHub App/PAT token secret if checks must run without that approval step.
