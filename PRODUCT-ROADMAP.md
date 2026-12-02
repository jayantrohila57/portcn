# Portcn product roadmap

**Status date:** 2026-12-02 (Asia/Kolkata)
**Latest published CLI version:** `v0.7.0` (npm and GitHub Release on `main`)
**Current integration branch:** `dev` (ahead of `main`; unreleased `0.8.0` candidate via promotion PR #206)
**Canonical capability tracker:** [GitHub Issues](https://github.com/jayantrohila57/portcn/issues)

GitHub issue state, status labels, and acceptance criteria are authoritative. This roadmap summarizes verified implementation and release evidence, dependencies, and the agreed order. Update it with issue and code changes in the same task. A merged PR alone does not establish completion: verify its acceptance criteria against code, tests, and the release tag.

## Published vs integration branch

| Capability                                                                         | In published `v0.7.0` | On `dev` (not yet on `main`/npm) |
| ---------------------------------------------------------------------------------- | --------------------- | -------------------------------- |
| Unified Linux providers and dashboard (#181–#187)                                  | Yes                   | Yes                              |
| MCP: `list_listeners`, `diagnose_port`, `check_port_availability`, `suggest_ports` | Yes                   | Yes                              |
| Evidence-backed service relationships (#186) via `discover snapshot`               | No                    | Yes (merged #204)                |
| Linux MCP `discovery_snapshot`                                                     | No                    | Yes (merged #204, #205)          |
| JSON stdout broken-pipe handling (#207)                                            | No                    | Yes (merged #207)                |
| Dashboard PTY matrix in CI (#203)                                                  | No                    | Yes (stabilization PR)           |

Do not describe integration-branch-only surfaces as available from `npm install portcn@0.7.0` until Release Please publishes a new tag.

## Product direction

Portcn’s target is [runtime intelligence for developers and AI agents](PRODUCT-VISION.md). Today it is a Linux-first local service discovery CLI. Runtime discovery and probes are read-only; users can explicitly save local configuration and open a selected local URL. The published `v0.7.0` Linux command set includes visible TCP/UDP listeners, process and project evidence, saved service details, Docker and Podman inventory, local endpoints, readiness, connection diagnostics, bounded port waits, a read-only MCP server with four tools, and a unified service dashboard that combines visible native listeners, containers, Nginx configuration, and systemd units. Rootlessport forwarding attribution and scoped container deduplication help connect observations across providers. The integration branch adds `portcn discover snapshot` and Linux MCP `discovery_snapshot` for evidence-backed relationships without changing per-provider command JSON. Discovery is limited by the current user, namespace, installed tools, and selected runtime context. A point-in-time observation never reserves a port or proves internet reachability. Portcn does not stop, restart, or otherwise manage services.

The published package also contains a limited macOS listener adapter for `list`, `inspect`, and `diagnose`. macOS process command lines, user IDs, project context, and agent markers are unavailable. Preserve this implementation without expanding macOS coverage during the Linux-first roadmap. Windows listener discovery and further standalone distribution work are deferred until the Linux product is complete. The npm package remains the primary distribution; no binaries are planned.

## Verified release baseline

- GitHub Release `v0.7.0` was published on 2026-11-25. Promotion PR #194 and Release Please PR #200 used true merge commits; the exact `v0.7.0` tag resolves to release commit `f1c63f5`. PR #201 synchronized it to `dev` with true merge commit `443aeec`.
- Release automation published `portcn@0.7.0` to npm; registry metadata reports Node.js `>=22`. The source workspace and build target remain Node.js 24 or newer.
- The release tag set on `main` ends at `v0.7.0` until an authorized promotion merges `dev` and Release Please publishes the next version.
- Issues #181–#185 and #187 are included in published `v0.7.0`: read-only Podman discovery, scoped Docker/Podman observation deduplication, rootlessport attribution, Nginx configuration discovery, systemd service/socket discovery, and the unified service dashboard.
- Issue #186 was implemented on `dev` via PR #204 (`discover snapshot`, `@portcn/core` correlations, Linux MCP `discovery_snapshot`). Acceptance criteria were verified against tests in `packages/core/test/service-relationships.test.ts`, `apps/cli/test/discovery-coordinator.test.ts`, and CLI/MCP integration; closure is tracked on GitHub after stabilization.
- Integration branch also carries CI alignment for Node 22 MCP tools (#205) and the JSON broken-pipe fix (#207).

## Current capability status

| Capability                             | Verified implementation                                                                                                | Status and release                                                  |
| -------------------------------------- | ---------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------- |
| Listener listing and inspection        | TCP/UDP, IPv4/IPv6, Linux `ss`, limited macOS `lsof` adapter                                                           | Released; core diagnosis in `v0.3.0`, macOS adapter in `v0.6.0`     |
| Port diagnosis and JSON contracts      | Visible owners, permissions/namespaces, deterministic versioned JSON and sanitized errors                              | Released; `v0.3.0`–`v0.4.0`                                         |
| Project and process evidence           | Worktree/project attribution, opt-in agent markers, PID reuse checks, endpoint/project comparison                      | Released; `v0.4.0`                                                  |
| Terminal experience and saved services | Interactive listener dashboard, PTY-tested rendering, favorites, aliases, groups, recovery                             | Released; `v0.4.0`; PTY matrix runs in CI on `dev`                  |
| Docker and bind scope                  | Read-only container inventory, Compose labels, mappings, health metadata, exposure classifications                     | Released; `v0.4.0`; Docker CLI/daemon access is optional            |
| Podman inventory                       | Read-only list/inspect via caller's configured connection; rootless and rootful visibility follows caller permissions  | Released in `v0.7.0`                                                |
| Container identity reconciliation      | Scoped runtime/context/host/container identities and published mapping edges prevent incompatible observations merging | Released in `v0.7.0`                                                |
| Local endpoints and probes             | Saved local URL candidates, explicit open, bounded readiness and connection checks                                     | Released; `v0.5.0`                                                  |
| Port availability and wait             | Point-in-time check/suggestions and bounded cancellable wait                                                           | Released; availability in `v0.4.0`, wait in `v0.6.0`                |
| MCP server (published)                 | Four bounded read-only stdio tools: listeners, diagnosis, availability, suggestions                                    | Released; `v0.6.0`–`v0.7.0`                                         |
| MCP `discovery_snapshot` (Linux)       | Bounded relationship summary from shared discovery coordinator                                                         | Integrated on `dev`; targets next release after promotion #206      |
| Unified discovery architecture         | Typed identity, provider-result, evidence, freshness, scope, partial-result, and correlation contracts                 | Released in `v0.7.0`                                                |
| Service relationships and dependencies | `discover snapshot`, correlation engine, bounded human/JSON summaries; per-command JSON unchanged                      | Verified on `dev` (#186 / #204); unpublished until next release tag |
| Node runtime                           | CLI package supports Node.js 22+; workspace/build require Node.js 24+                                                  | Released; `v0.6.0`                                                  |
| macOS listener discovery               | `list`, `inspect`, and `diagnose`; Linux-only process/project fields unavailable                                       | Released; `v0.6.0`; do not expand during Linux-first work           |
| Rootlessport forwarding attribution    | Relates visible host forwarding helpers to scoped container port mappings                                              | Released in `v0.7.0`                                                |
| Nginx and systemd discovery            | Reports Nginx configuration evidence and visible systemd service/socket state separately from observed listeners       | Released in `v0.7.0`                                                |
| Unified service dashboard              | Presents available native listeners, Docker/Podman containers, Nginx, and systemd service records in one Linux TUI     | Released in `v0.7.0`                                                |
| TLS certificate inspection             | Strict TLS request validation exists; certificate inventory/details do not                                             | Partial; issue #117                                                 |
| Windows listener discovery             | No implementation found                                                                                                | Deferred; issue #141                                                |
| Process termination                    | No signals, lifecycle operations, or safe-to-stop verdict                                                              | Not implemented; design issue #144                                  |

## Sequential execution and acceptance gates

The [vision](PRODUCT-VISION.md) is canonical. Phases are dependency ordered, not release commitments. Phase 00 is **complete** on `dev`: owner-approved and integrated in PR #232, with the documented one-time CI exception and outstanding macOS validation. Its target architecture pairs a deterministic discovery engine with a model- and provider-independent AI reasoning harness; the harness is not implemented. Phase 01 has existing stabilization work in progress; phases 02–08 are **not started as phases**, although reusable pieces already exist. Do not start a later phase until the current phase meets its criteria and receives owner review. Before starting, reconcile code and issue state, prerequisites and measurable acceptance; split work into existing or appropriately scoped issues. Before completion, record implementation and issue evidence, automated tests, real-world behavior, documentation, security, performance, CI and owner review. A merge alone is insufficient. Preserve existing macOS behavior; defer Windows (#141) and standalone distribution until Linux completion.

**Common definition of done for every phase:** all phase capabilities and issue acceptance criteria have traceable evidence; automated regression and relevant real-world, partial-visibility and failure-path checks pass or documented environment gaps are resolved; documentation and supported interface compatibility are verified; privacy, least privilege, bounded resource use and measured performance are reviewed; required CI passes and the owner reviews the outcome. Phase-specific criteria below add to this gate. Existing issues remain authoritative; mapping does not close, change or duplicate them.

### Phase 00 — Vision Lock

- **Objective and scope:** Establish the canonical vision, governance and roadmap.
- **Prerequisites, reusable implementation and issues:** Existing roadmap and release evidence; #231.
- **Required capabilities and measurable acceptance:** Vision, domain model, issue mapping, sanitized scenarios and phase gates are documented and reviewed.
- **Testing and validation:** Apply the common gate, including focused automated and realistic Linux fixtures for each criterion, documented limitations, and required CI.
- **Security and performance:** Apply the common gate; retain read-only defaults, bounded collection and explicit visibility limits.
- **Definition of done:** All criteria above and the common gate, including owner review.
- **Status:** Complete on `dev` (PR #232, squash commit `d55a0b5`); owner approved the vision on 2026-12-02. GitHub Actions was unavailable; the owner authorized a one-time exception after local validation. The original ruleset was restored and verified. GitHub-hosted CI and macOS `lsof` validation remain outstanding; see PR #232.
- **Exclusions:** No implementation expansion.

### Phase 01 — Foundation Stabilization

- **Objective and scope:** Complete and verify existing capabilities before expansion.
- **Prerequisites, reusable implementation and issues:** Existing CLI, providers, core contracts, dashboard and MCP; #220, #226, #227, #213. #230 is merged but #226 remains open.
- **Required capabilities and measurable acceptance:** Inventory and verify every #220 acceptance item; resolve or explicitly disposition linked defects; test real processes and provider limits; reconcile #213 and docs.
- **Testing and validation:** Apply the common gate, including focused automated and realistic Linux fixtures for each criterion, documented limitations, and required CI.
- **Security and performance:** Apply the common gate; retain read-only defaults, bounded collection and explicit visibility limits.
- **Definition of done:** All criteria above and the common gate, including owner review.
- **Status:** In progress; existing work requires verification.
- **Exclusions:** No new discovery features; #211 and #212 remain later work.

#### Phase 01 starting inventory (2026-12-02 IST)

Baseline: `dev` at `d55a0b5`; published `v0.7.0` remains distinct from unreleased integration. [#220](https://github.com/jayantrohila57/portcn/issues/220) remains open with all ten acceptance items unchecked. The older evidence table below is a starting inventory, not completion evidence. PRs #224, #228, #229 and #230 are integrated fixes; #226 remains open until its complete fixture and output acceptance is verified. #227 remains open for bounded Git lookup and measurement. #213 remains open for relationship and documentation reconciliation; preserve its dependencies and distinguish future #211 and #212 work.

Work in order: (1) reconcile each registered command, provider, contract, test, runtime prerequisite and visibility limit against #220; (2) verify ownership and role regression cases and resolve #226, then measure and address #227 with worktree and freshness checks; (3) reconcile provider relationships and #213; (4) exercise CLI, JSON, MCP and terminal failure/partial paths and the privacy, performance, packaging and platform matrices; (5) reconcile docs, issue evidence and owner review. Record exact commands, environments, results and unavailable checks. The GitHub Actions incident and the missing macOS validation from #232 are explicit carry-forward items, not successful CI evidence. No Phase 02 harness implementation is authorized by this inventory.

#### Capability inventory — first current sweep (2026-12-02 IST)

Baseline `45be499` on Linux, Node 26.13.1 and pnpm 12.3.4. This is an inventory and smoke test, **not** acceptance of all behaviors. `ss`, Docker, Podman and systemctl were present; nginx was unavailable. With an isolated temporary configuration, each JSON smoke command below completed and parsed; the unified snapshot returned **partial**, with native, Docker, Podman and systemd providers complete and Nginx unavailable. An exit-zero provider envelope does not prove complete visibility, active endpoints or correct associations. Times and machine-specific data are not retained as performance claims.

Paths below are under `apps/cli/src/commands`, tests under `apps/cli/test` unless stated otherwise. `--json` means the existing documented versioned or legacy contract, not a new interface.

| Surface                                                                    | Implementation and expected contract                                                                                                   | Coverage and current evidence                                                                                | Remaining acceptance / limitation                                                                                                                                                                                                                                                                                                                                                         |
| -------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `list`, `inspect`, `diagnose`                                              | `list.ts`, `inspect.ts`, `diagnose.ts`; `ss` on Linux, `lsof` on macOS; visible TCP/UDP and ownership                                  | `list`, `inspect`, `diagnose` tests; JSON smoke parsed                                                       | Validate shared owners, IPv6, disappearing PIDs, namespace and permission limits; macOS #233 CI passed but broader live platform matrix remains                                                                                                                                                                                                                                           |
| `check`, `suggest`, `wait`                                                 | `availability.ts`; point-in-time overlap and bounded JSON/JSONL; never reserves                                                        | `availability.test.ts`; all three JSON smokes parsed                                                         | Verify conflict, unknown, cancellation, timeout and IPv4/IPv6 dual-stack behavior                                                                                                                                                                                                                                                                                                         |
| `assess`, `verify`                                                         | `process-assessment.ts`, `endpoint-verification.ts`, `project-context.ts`, `agent-attribution.ts`; scoped checkout/session evidence    | Corresponding tests; live assess reported matching, unused endpoint verification unavailable                 | Confirm PID reuse, ambiguous ancestry, worktrees and endpoint ownership; unavailable is not non-membership                                                                                                                                                                                                                                                                                |
| `discover project`                                                         | `discover-project.ts` and core project discovery/semantics/presentation; checkout-scoped runtimes and listener evidence                | `discover-project.test.ts` and core tests; JSON smoke parsed; fixes #229/#230 integrated                     | Complete #226 real-process and classification matrix (non-Node `repl` and `node-*` false positives fixed in #235; fixture coverage for roles and a live checkout listener added in the current task; redundant parallel test rebuilds removed after a CI artifact race, pending integration) and #227 scoped Git caching/performance; container project attribution #211 remains deferred |
| `discover snapshot`                                                        | `discover.ts`, `discovery-coordinator.ts`, core `discovery.ts` and `service-relationships.ts`; additive evidence and relationship JSON | `discover`, `discovery-coordinator`, core discovery/relationship tests; live JSON parsed with partial status | Reconcile #186/#213 edge acceptance, owner multiplicity, provider scope and partial outcomes; live peer work #212 deferred                                                                                                                                                                                                                                                                |
| Docker, Podman, rootlessport and exposure                                  | `docker.ts`, `podman.ts`, `rootlessport.ts`, `exposure.ts`; runtime-context inventory, mappings and scoped bind evidence               | Matching tests and fixtures; all three command JSON smokes parsed; snapshot reported Docker/Podman complete  | Verify rootless/rootful, stopped containers, remote contexts, denied access, forwarding and configured vs active associations                                                                                                                                                                                                                                                             |
| Nginx and systemd                                                          | `nginx.ts`, `systemd.ts`; readable configuration and manager records, separately from observed sockets                                 | Matching tests; JSON smokes parsed; live snapshot Nginx unavailable and systemd complete                     | Exercise installed Nginx, malformed config, unit/socket variants, partial/denied providers and actual relationship evidence                                                                                                                                                                                                                                                               |
| `endpoint list/check/open`, root `open`                                    | `endpoints.ts`, `endpoint-url.ts`; selected local endpoint list, explicit bounded check or browser open                                | `endpoints.test.ts`; isolated empty endpoint-list JSON parsed                                                | Test isolated HTTP/HTTPS, refusal/timeout and explicit browser-open behavior; no external request made in this sweep                                                                                                                                                                                                                                                                      |
| `readiness list/check`, `connection check`                                 | `readiness.ts`, `connection.ts`; bounded retries and staged local connectivity                                                         | Matching tests; isolated empty readiness-list JSON parsed                                                    | Exercise actual local servers, timeout, refusal, TLS errors, retries and cancellation; avoid external endpoints                                                                                                                                                                                                                                                                           |
| `config list/add/edit/remove`, `config group add/remove`, `config recover` | `config.ts`, `config-store.ts`; explicit saved config and backup recovery                                                              | `config-store.test.ts`; isolated empty list JSON parsed                                                      | Verify CRUD, persistence, recovery and concurrent writes in isolated XDG directories; this sweep made no mutations                                                                                                                                                                                                                                                                        |
| Interactive dashboard / `list --interactive`                               | `tabs.ts`, `service-dashboard.ts`, `terminal.ts`; keyboard, resize, filtering, rendering and terminal restoration                      | `tabs` and `service-dashboard` tests; seven PTY cases passed in #233 CI                                      | Complete live interaction, empty/partial providers, error exits, long/wide text and restoration matrix; do not replace renderer                                                                                                                                                                                                                                                           |
| MCP stdio                                                                  | `mcp.ts`; bounded read-only listener/diagnosis/availability tools and Linux snapshot                                                   | `mcp.test.ts`; #233 CI passed packaged Node 22 MCP check                                                     | Exercise actual subprocess lifecycle, valid/invalid/error requests, cancellation, bounds, redaction and cleanup                                                                                                                                                                                                                                                                           |
| CLI entry, JSON and distribution                                           | `index.ts`, `commands/index.ts`, `json.ts`, package manifest; Commander commands and supported versioned output                        | `cli.test.ts`; #233 CI passed Node 22 packaged runtime and macOS listener job                                | Run full leaf-command invalid/missing-dependency/broken-pipe matrix; verify artifact and live platforms without broadening supported scope                                                                                                                                                                                                                                                |

The smoke sweep did not execute `open`, endpoints checks, readiness/connection probes, config mutations or MCP requests against the host. Do not mark #220 inventory or any linked issue complete until these paths and listed acceptance gaps are verified. Provider-specific success here is limited to the current user, runtime connections and namespaces.

### Phase 02 — Application Identity

- **Objective and scope:** Identify and classify applications using independent evidence.
- **Prerequisites, reusable implementation and issues:** Phase 01; existing project/process attribution and core identities; #211.
- **Required capabilities and measurable acceptance:** Separate application, instance, role, package, supervisor and checkout; validate ambiguous desktop, browser and IDE cases and container checkout evidence; retain unknowns. Establish harness foundations alongside identity: evidence references, bounded MCP investigation, context management, structured classification output validation, confidence and separate AI hypotheses. Test iterative follow-up, redaction, cache provenance, identity/freshness revalidation and invalidation; deterministic discovery must work without AI.
- **Testing and validation:** Apply the common gate, including focused automated and realistic Linux fixtures for each criterion, documented limitations, and required CI.
- **Security and performance:** Apply the common gate; retain read-only defaults, bounded collection and explicit visibility limits.
- **Definition of done:** All criteria above and the common gate, including owner review.
- **Status:** Not started as a phase; prerequisite phases and owner review required.
- **Exclusions:** No identity from names or ports alone.

### Phase 03 — Network and IPC Discovery

- **Objective and scope:** Discover accessible sockets, namespaces and local communication.
- **Prerequisites, reusable implementation and issues:** Phase 02; existing listener, container mapping and scope providers; #212.
- **Required capabilities and measurable acceptance:** Cover TCP, UDP, Unix and stdio metadata, multiple owners, PID reuse, per-socket namespace and remote scope; distinguish mappings from listeners and peers from dependencies. Extend bounded harness investigation and evidence references to these scopes; test redaction and cache revalidation when socket or process identity changes.
- **Testing and validation:** Apply the common gate, including focused automated and realistic Linux fixtures for each criterion, documented limitations, and required CI.
- **Security and performance:** Apply the common gate; retain read-only defaults, bounded collection and explicit visibility limits.
- **Definition of done:** All criteria above and the common gate, including owner review.
- **Status:** Not started as a phase; prerequisite phases and owner review required.
- **Exclusions:** No payload inspection; elevated access only by explicit opt-in.

### Phase 04 — AI and MCP Discovery

- **Objective and scope:** Identify AI applications, agents, inference servers and MCP integrations.
- **Prerequisites, reusable implementation and issues:** Phase 03; existing opt-in agent evidence and read-only MCP server; #105, #106, #116.
- **Required capabilities and measurable acceptance:** Distinguish configured, running and verified sessions and AI, LSP and gRPC roles; cover HTTPS, Unix and stdio transports with evidence. Extend classification workflows for external agents and optional local Ollama models without coupling discovery to a model or provider; validate structured results, cited evidence and uncertainty.
- **Testing and validation:** Apply the common gate, including focused automated and realistic Linux fixtures for each criterion, documented limitations, and required CI.
- **Security and performance:** Apply the common gate; retain read-only defaults, bounded collection and explicit visibility limits.
- **Definition of done:** All criteria above and the common gate, including owner review.
- **Status:** Not started as a phase; prerequisite phases and owner review required.
- **Exclusions:** No MCP inference from stdio or keywords alone; no active probing by default.

### Phase 05 — Runtime Relationship Graph

- **Objective and scope:** Connect applications, projects, processes, services and infrastructure.
- **Prerequisites, reusable implementation and issues:** Phase 04; existing #180 contracts and #186 snapshot; #213.
- **Required capabilities and measurable acceptance:** Represent scoped edges with evidence, confidence, freshness and uncertainty; verify project-to-process, socket, service and container cases and observed peers. Expose bounded graph investigation to the harness and keep AI-proposed edges distinct until deterministic evidence verifies them.
- **Testing and validation:** Apply the common gate, including focused automated and realistic Linux fixtures for each criterion, documented limitations, and required CI.
- **Security and performance:** Apply the common gate; retain read-only defaults, bounded collection and explicit visibility limits.
- **Definition of done:** All criteria above and the common gate, including owner review.
- **Status:** Not started as a phase; prerequisite phases and owner review required.
- **Exclusions:** Communication alone is not functional dependency.

### Phase 06 — Developer and Agent Experience

- **Objective and scope:** Provide coherent CLI, TUI, JSON and MCP experiences.
- **Prerequisites, reusable implementation and issues:** Phase 05; existing port workflows, dashboard and versioned JSON/MCP.
- **Required capabilities and measurable acceptance:** Exercise application and project workflows, explanations and conflicts; preserve supported contracts; validate accessibility, docs and user feedback. Exercise external-agent MCP workflows, iterative context handling and provider-independent structured outputs, including model-unavailable operation.
- **Testing and validation:** Apply the common gate, including focused automated and realistic Linux fixtures for each criterion, documented limitations, and required CI.
- **Security and performance:** Apply the common gate; retain read-only defaults, bounded collection and explicit visibility limits.
- **Definition of done:** All criteria above and the common gate, including owner review.
- **Status:** Not started as a phase; prerequisite phases and owner review required.
- **Exclusions:** No removal of supported port workflows or unversioned breaking output.

### Phase 07 — Runtime Intelligence

- **Objective and scope:** Add bounded diagnostics, metrics, history and change detection.
- **Prerequisites, reusable implementation and issues:** Phase 06; existing readiness and connection checks; #110, #112, #113, #115, #117.
- **Required capabilities and measurable acceptance:** Define and measure budgets; verify opt-in collection, retention, redaction, meaningful diffs and diagnostic evidence. Extend harness context and cache revalidation to changes; distinguish model explanations from observed changes and verify bounded tool execution.
- **Testing and validation:** Apply the common gate, including focused automated and realistic Linux fixtures for each criterion, documented limitations, and required CI.
- **Security and performance:** Apply the common gate; retain read-only defaults, bounded collection and explicit visibility limits.
- **Definition of done:** All criteria above and the common gate, including owner review.
- **Status:** Not started as a phase; prerequisite phases and owner review required.
- **Exclusions:** No generic observability suite or unrestricted collection.

### Phase 08 — Safe Management and Release Readiness

- **Objective and scope:** Design approved lifecycle operations and achieve Linux maturity.
- **Prerequisites, reusable implementation and issues:** Phase 07; #144 and existing release/security policies.
- **Required capabilities and measurable acceptance:** Obtain separate owner approval for mutation; verify previews, identity revalidation, protected services, scoped permissions, failure recovery and Linux release acceptance. Verify that AI recommendations cannot authorize operations, and test guardrails and deterministic operation without a model.
- **Testing and validation:** Apply the common gate, including focused automated and realistic Linux fixtures for each criterion, documented limitations, and required CI.
- **Security and performance:** Apply the common gate; retain read-only defaults, bounded collection and explicit visibility limits.
- **Definition of done:** All criteria above and the common gate, including owner review.
- **Status:** Not started as a phase; prerequisite phases and owner review required.
- **Exclusions:** No mutation before approval; no unauthorized production promotion, Windows expansion or standalone distribution.

### Sanitized future acceptance scenarios

Use synthetic fixtures and record expected evidence, ambiguity and visibility, never raw inventories, personal paths, credentials or sensitive arguments:

- A Python process runs a desktop discovery service; classify by corroborating evidence, not interpreter name. A single application owns multiple TCP, UDP and Unix sockets; shared sockets have multiple owners.
- Systemd supervises a system service, a developer tool and an AI application; supervisor does not determine role. A Docker proxy is a forwarding helper, not the container application; a configured mapping need not be an active listener.
- Namespaces belong to a container, browser sandbox, application sandbox or system service; a process may own sockets in another network namespace. Preserve socket scope and inaccessible data.
- Chromium-based browser, IDE and AI applications require distinct evidence. Agents may use HTTPS, Unix sockets or stdio; stdio alone is not MCP, and configuration does not prove an active session.
- Establish project ownership from evidence rather than names or port conventions. An observed communication edge does not by itself establish functional dependency.

## Release, docs, and development policy

- Keep `CHANGELOG.md` as the canonical Keep a Changelog source; `/whats-new` renders published sections only.
- Do not bump versions outside Release Please. Release eligibility remains limited to shipped behavior under `apps/cli/` or `packages/core/`.
- Promotion PR #206 (`dev` → `main`) is open for owner authorization; do not merge without explicit approval.
- Update this roadmap and affected Fumadocs/README/help/agent-skill pages when capability or release boundaries change.

## Historical reconciliation progress

| Phase                              | Status   | Evidence                                                                                                 |
| ---------------------------------- | -------- | -------------------------------------------------------------------------------------------------------- |
| Stabilization (2026-11-27)         | Complete | #186 verified vs tests; docs/skill/roadmap distinguish `v0.7.0` vs `dev`; #203 PTY step in CI `validate` |
| Release reconciliation `v0.7.0`    | Complete | Published tag and npm `0.7.0` verified                                                                   |
| Integration branch ahead of `main` | Active   | #204–#207 on `dev`; promotion #206 awaiting authorization                                                |

## Stabilization evidence on dev (historical baseline)

Baseline on 27 November 2026 at `eb8486e`, tracked in [#220](https://github.com/jayantrohila57/portcn/issues/220). The checkout was clean, 12 commits ahead of the published v0.7.0 tag. The full precommit check passed with 196 Vitest tests passing and one skipped. All seven dashboard PTY tests passed separately. These results establish reproducibility. Individual live checks and outstanding verification are listed below.

Implementation names in the table refer to modules in `apps/cli/src/commands`. Their corresponding tests are in `apps/cli/test`. Deterministic identity and relationship rules have additional tests in `packages/core/test`. The Linux smoke run exercised help for all 29 leaf commands. An exit-zero provider envelope can still contain partial or unavailable results.

| User surface and promise                                        | Implementation and focused coverage                                           | Baseline runtime evidence                                                                                                                                                                                                                           | Verification still required                                                                                                                     |
| --------------------------------------------------------------- | ----------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------- |
| List, inspect, diagnose visible TCP/UDP sockets and owners      | list, inspect, diagnose                                                       | Linux JSON parsed for all three                                                                                                                                                                                                                     | Shared ownership, IPv6, namespace and permission boundaries, macOS adapter                                                                      |
| Check, suggest and wait for visible availability                | availability                                                                  | Check and suggest returned JSON. Wait emitted state-change and available JSON Lines                                                                                                                                                                 | Conflicts, cancellation and timeout                                                                                                             |
| Compare process identity and project ownership                  | process-assessment, project-context, agent-attribution, endpoint-verification | Assess returned JSON with an explicit checkout                                                                                                                                                                                                      | PID reuse, tentative ancestry, worktree isolation and endpoint comparison                                                                       |
| Identify project runtimes and their listeners                   | discover-project and core project-discovery modules                           | Project JSON parsed. Baseline output classified Biome as an orchestrator and labeled 103 listeners unrelated using socket characteristics. The #226 correction uses direct checkout ownership for unrelated sockets and identifies Biome as tooling | Direct owner checkout evidence survives conflicting launcher ancestry (#225). Verify role and ownership evidence, workers and sibling checkouts |
| Save aliases, favorites and groups, recover local configuration | config, config-store                                                          | Config list returned JSON with isolated XDG configuration                                                                                                                                                                                           | Persistence, recovery and concurrent writes                                                                                                     |
| Discover, verify and open local endpoints                       | endpoints, endpoint-url, endpoint-verification                                | Endpoint list returned JSON                                                                                                                                                                                                                         | Isolated HTTP/HTTPS listeners, local URL validation and explicit browser opening                                                                |
| Check service readiness and diagnose connections                | readiness, connection                                                         | Help exercised                                                                                                                                                                                                                                      | Refusal, timeout, strict TLS and independent health evidence                                                                                    |
| Inventory Docker and Podman, mappings and context               | docker, podman                                                                | Both provider envelopes parsed. The baseline Docker CLI rejected the context query; the coordinator now uses the supported context command, tracked in [#222](https://github.com/jayantrohila57/portcn/issues/222)                                  | Correct context identity, verify rootful, rootless, remote and permission-limited inventory                                                     |
| Bind exposure, container deduplication and forwarding           | exposure, rootlessport, discovery-coordinator and core discovery              | Exposure JSON parsed                                                                                                                                                                                                                                | Exact mapping attribution, remote collision and IPv6 fixtures plus live forwarding                                                              |
| Read configured Nginx listeners and systemd services/sockets    | nginx, systemd                                                                | Both provider envelopes parsed                                                                                                                                                                                                                      | Check multiple endpoints, socket types, availability and configured versus observed evidence                                                    |
| Correlate provider records in a bounded snapshot                | discovery-coordinator and core service-relationships                          | Baseline snapshot exited 1 with empty stdout on a non-concrete systemd socket. The coordinator now retains unit-scoped evidence for that case, tracked in [#221](https://github.com/jayantrohila57/portcn/issues/221)                               | Restore partial results, verify edges against #186 and reconcile #213                                                                           |
| Navigate listeners and services in a terminal                   | tabs, service-dashboard, terminal and dashboard PTY suite                     | Seven PTY cases passed                                                                                                                                                                                                                              | Live screenshot review, long names, resize, error exit and cursor restoration                                                                   |
| Consume versioned JSON and MCP stdio tools                      | json, stdout, mcp                                                             | Thirteen command responses parsed as JSON, plus wait as JSON Lines                                                                                                                                                                                  | MCP initialization through shutdown, partial providers, closed pipes and redaction                                                              |
| Install the CLI and execute it on supported Node versions       | CLI package check and CI jobs                                                 | Package check passed in workspace validation                                                                                                                                                                                                        | Exact Node 22 artifact execution and macOS job evidence                                                                                         |
| Keep observation bounded and private                            | Provider subprocesses, process metadata readers and rendering                 | One live sample took 130 ms for list, 597 ms for project discovery and 781 ms for the failed unified snapshot                                                                                                                                       | Repeated timings, scale, subprocess counts, resource limits and dependency advisory assessment                                                  |

Work through the ten phases in #220. Record defects as linked issues with reproductions and acceptance criteria. Container-to-checkout attribution (#211) and established TCP peers (#212) remain separate future work.
