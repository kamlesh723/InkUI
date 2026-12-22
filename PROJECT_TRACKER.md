# InkUI project tracker

Last updated December 22, 2026.

## Adoption

The hourly component release automation was removed. The [build monitor quickstart](https://inkui-lib.vercel.app/docs/getting-started/build-monitor) gives visitors a complete example using TaskList and LogView. The homepage and GitHub README link to it.

## December 22 canary reports

Canary operators need enough samples and elapsed time before comparing error rates with the baseline or checking failures against a budget. Added ErrorBudget, CanaryComparison, SampleCoverage and ObservationWindow. All four installed from public npm 0.15.0 and rendered their documented examples in a clean project. All 136 local build and test tasks passed. Verified production previews, changelog, CI, publishing and Vercel. [Feature PR](https://github.com/kamlesh723/InkUI/pull/26) · [Release PR](https://github.com/kamlesh723/InkUI/pull/27) · [Release checks](https://github.com/kamlesh723/InkUI/commit/5776f31aec68dfa0f4be405367380ff16f537455/checks)

Next, combine regional sample coverage and the observation window with the canary comparison in a runnable rollout example.

## December 21 deployment reports

Deployment operators need to see replica readiness, canary allocation, version drift and resource headroom. Added RolloutStatus, TrafficSplit, VersionMatrix and CapacityReport with previews and terminal examples. All four installed from public npm 0.14.0 and rendered their documented examples in a clean project. All 128 local build and test tasks passed. Verified production previews, changelog, CI, publishing, and Vercel. [Feature PR](https://github.com/kamlesh723/InkUI/pull/24) · [Release PR](https://github.com/kamlesh723/InkUI/pull/25) · [Release checks](https://github.com/kamlesh723/InkUI/commit/52e8d63eed7c639feec9ff950e77b125c110f3be/checks)

Next, combine rollout and traffic reports in a runnable canary deployment example.

## December 20 build diagnostics

Installed all four components from public npm 0.13.0 in a clean project and rendered each documented example. StageTimeline showed 90ms elapsed for two overlapping 60ms jobs. DurationDiff showed the baseline change, RetryHistory separated work from backoff and CacheReport excluded bypassed stages from the hit rate. All 120 local tasks passed. Production previews, changelog, CI and publishing were verified. [Feature PR](https://github.com/kamlesh723/InkUI/pull/22) · [Release PR](https://github.com/kamlesh723/InkUI/pull/23) · [Release checks](https://github.com/kamlesh723/InkUI/commit/33cf69b7bfa8c83a582ed69a2455c8bd782a83a8/checks)

Next, use a recorded build to demonstrate how a cache miss and a retry affect elapsed time.

## Component previews

- Added browser demos for the 17 missing components, a [searchable gallery](https://inkui-lib.vercel.app/components), sitemap and README examples.
- The docs build checks each rendered page against the CLI registry. For new components, compare demo interactions and sample output with the actual Ink component.
- Next, collect feedback on the gallery and identify demos that need more terminal states.

## Project map

| Area | Where to start | What it does |
| --- | --- | --- |
| Terminal components | [packages](packages) | 63 component packages for input, feedback, layout, navigation, data and streaming. Panel also exports SplitPane. |
| Shared code | [core](packages/core/src), [hooks](packages/hooks/src) | Theme and border tokens, focus management, key bindings, terminal size and async state. |
| CLI | [apps/cli](apps/cli) | Lists and copies source, previews foundation components, and exports themes. The registry build copies package source and rewrites core imports to the generated `_core.ts`. |
| Website | [apps/docs](apps/docs) | Next.js landing page, Fumadocs MDX, animated browser previews and a Fumadocs search endpoint. |
| Examples | [demo](apps/demo), [git-tidy](apps/git-tidy), [inkui-sysmon](apps/inkui-sysmon) | GIF showcase and two composed terminal applications. |
| Tooling | [CI and publish workflows](.github/workflows), [Turbo tasks](turbo.json), [Changesets](.changeset) | pnpm workspaces, tsup builds, tests, and npm releases. |

I reviewed the public repository, the deployed landing page and component docs, and the open issue discussion. The audit fixes were carried from the downloaded snapshot onto `fix/inkui-maintenance`, based on GitHub `main`. [Maintenance branch](https://github.com/kamlesh723/InkUI/tree/fix/inkui-maintenance) · [Deployed website](https://inkui-lib.vercel.app) · [Issue #1](https://github.com/kamlesh723/InkUI/issues/1)

## TaskList

- Implemented a display for parallel job snapshots, with independent statuses, live elapsed times, fixed final durations, and optional details. [Component source](packages/task-list/src/TaskList.tsx)
- Added TaskList to the installer, terminal playground, a simulated parallel-build demo, the docs sidebar, and the homepage showcase. [Reference](apps/docs/content/components/task-list.mdx)
- Added a minor Changeset for the installer. The TaskList workspace package is private pending standalone npm setup.
- Passed the full workspace build and tests with forced colors, including five TaskList tests. Verified the parallel-build demo, the installer and copied example, and the production docs page and search result.

## LogView

- Implemented severity labels, bounded scrollback, and keyboard navigation. Pausing anchors the viewport by entry ID so new log messages do not shift the visible rows.
- Added LogView to the installer registry, terminal playground, simulated build demo, docs navigation, and landing-page showcase. [Component source](packages/log-view/src/LogView.tsx) · [Reference](apps/docs/content/components/log-view.mdx)
- Added a Changeset for the installer release. The workspace package is private until it can be published and configured as a standalone npm package.
- Passed the workspace build and tests, including five LogView tests. Verified that the built CLI can copy LogView and that the copied docs example type-checks and runs with piped input. Checked the production docs build's homepage, LogView reference, and search results.

## Maintenance audit

- Made `inkui add` keep existing files by default, restore missing files on retry, and report failed installs with a nonzero exit code. Added `--overwrite` for intentional replacement of component files.
- Corrected CLI bundling for the `@inkui-cli` scope and added copied component sources to the Turbo cache inputs. Added CLI integration tests to CI and staged a Changeset.
- Updated clipboard and Git subprocesses to pass text and arguments directly. Updated theme export to use the copied core types when available and made the Confirm playground preview inactive.
- Fixed duplicate shebangs that prevented both compiled showcase CLIs from starting.
- Fixed the website’s install commands and landing-page examples, added the missing Panel and SplitPane docs, and updated the README and fresh-project instructions.
- Removed the unused Pagefind build step. The site serves Fumadocs search through `/api/search`. Restored Next.js type validation for the website and excluded the standalone PTY prototype, which has no configured app entry point or dependencies.
- Updated five export smoke tests to check the package entry points without timing a lazy import inside the test.

## Verification

- Installed the pinned workspace dependencies with a frozen lockfile on Windows using Node 22.
- Passed the full workspace build and test pipeline with 74 successful Turbo tasks, including 169 package tests and three CLI integration tests. Checked the CLI with TypeScript separately.
- Ran `inkui add --all` in a clean consumer directory and type-checked all 33 registry entries and eight website examples against the generated source.
- Ran the CLI integration tests for fresh installs, preserving edits, restoring missing files, explicit replacement and failure exit codes. The npm pack dry run included the executable and registry.
- Checked the local production site's homepage, Panel reference and search results for SplitPane over HTTP. Both rebuilt showcase CLIs started successfully.

## Maintenance backlog

- [x] Merge the maintenance changes and verify main-branch CI and the production deploy. [Maintenance PR](https://github.com/kamlesh723/InkUI/pull/2)
- [x] Enable npm trusted publishing and verify `@inkui-cli/inkui@0.5.1` and `@inkui-cli/confirm@0.1.2`. [Publish run](https://github.com/kamlesh723/InkUI/actions/runs/48808587553)
- [x] Published installer 0.6.0 and verified `npx @inkui-cli/inkui add log-view` in an empty directory. [Publish run](https://github.com/kamlesh723/InkUI/actions/runs/48877084910)
- [ ] Publish the installer release that carries TaskList, then verify `npx @inkui-cli/inkui add task-list` against npm.
- [ ] Before releasing other existing packages, add their repository metadata and authorize `kamlesh723/InkUI` and `publish.yml` in each package's npm trusted-publisher settings. [npm setup guide](https://docs.npmjs.com/trusted-publishers/)
- [ ] Run a clean packed-install check in CI on Windows and Linux, then verify ESM and CJS consumption of the standalone component packages on the supported Node versions.
- [ ] Harden keyboard and state handling. Start with DataTable after search shrinks its pages, ScrollArea after its children shrink, and JSONViewer when focus moves beyond `maxHeight`.
- [ ] Add interactive regressions for keyboard focus, multi-character paste, narrow terminals, and Unicode display width. Current tests lean heavily on static render checks.
- [ ] Keep the registry, docs navigation, website cards, and terminal playground in sync. Document the four hooks and decide which examples from the playground should expand next.
- [ ] Resolve the standalone PTY prototype and review large-input performance in DiffView. Keep any future PTY integration separate from the hosted browser previews.
- [ ] Track the contributor PR for the InkUI Agent Skill. The issue discussion clarifies that the request is for Agent Skills, and the maintainer has invited a PR. [Issue #1 discussion](https://github.com/kamlesh723/InkUI/issues/1#issuecomment-7477356522)

## Component roadmap

| Order | Component | First release |
| --- | --- | --- |
| 1 | **CommandPalette** | Search actions by label and keywords, show shortcut hints, skip disabled actions, and invoke the selected action. |
| 2 | **MessageList** | Validate the API first with a documented recipe using StreamingText, Markdown and CodeBlock. Extract a component when the recipe exposes a reusable message and scrolling model. |

For each new component, add its package exports, copy registry entry, test, terminal demo, MDX page, and website navigation. Run the CLI against an empty consumer project and check that the copied example runs.

## Working commands

```sh
pnpm install --frozen-lockfile
pnpm build
pnpm test
pnpm --filter @inkui-cli/docs dev
pnpm --filter @inkui-cli/inkui demo
```

The workspace pins pnpm 10.33.0 and CI runs Node 20. On Windows, use `pnpm.cmd` if PowerShell blocks the `pnpm.ps1` shim. Update this file after each pass with checks run and any remaining release work.

## Product research and next milestones (December 2026)

| Priority | Deliverable | How to verify it |
| --- | --- | --- |
| 1 | Publish TaskList from PR #7, then ship a runnable build-monitor recipe combining TaskList and LogView. Link the same example from npm, GitHub and the website. | A first-time user can run the example from an empty directory, see a failed job and inspect its logs. |
| 2 | Add CommandPalette over the existing autocomplete and key binding primitives. Include searchable aliases, disabled actions, keyboard help and focus return. | Complete a command with only the keyboard, cancel it, and resume typing in the original input. |
| 3 | Add shared motion and output preferences. Give interactive progress a subtle transition, respect reduced motion in web previews and offer static terminal output, text status and explicit color controls. | Compare narrow terminals, NO_COLOR, piped output and a screen reader. A finished job prints once in plain mode. |
| 4 | Prototype a support-chat recipe with MessageList, StreamingText and Markdown. Extract MessageList after validating scrollback and cancellation. | Read an older message while new tokens arrive, then jump to the latest message. |
| 5 | Prototype a configuration wizard with validation, back and cancel using existing input, select, stepper and confirm components. | Correct a value on the previous screen without losing later answers. |

These priorities reflect comparable tools and the existing catalog. Validate onboarding with first-time users and measure time to the first running example before expanding the catalog.

Sources: [CLI Guidelines](https://clig.dev/), [Textual command palette](https://textual.textualize.io/guide/command_palette/), [Ink accessibility](https://github.com/vadimdemedes/ink#accessibility), [Bubbles components](https://github.com/charmbracelet/bubbles).

Release maintenance: website badges use the installer manifest and the website changelog reads its Changesets history. Check the npm dist-tag, GitHub release and production changelog after publication. The installer README and homepage update with the next npm publication.

## CommandPalette release

TaskList and CommandPalette shipped with installer 0.7.0. The hourly maintenance schedule and release verification procedure are documented in the [operating guide](MAINTENANCE_AGENT.md).

Implemented keyboard action search, aliases, scrolling, disabled states, cancellation and inactive focus. Added installer, playground, reference, demo and interaction tests. The minor installer release bundles CommandPalette and TaskList. TaskList timer assertions now use fixed clock readings under CI load.

## Verified component releases (Asia/Kolkata)

| Publication day | Installer | Components verified from public npm | Daily count |
| --- | --- | --- | --- |
| December 15, 2026 | 0.7.0 | TaskList, CommandPalette | 2 |
| December 16, 2026 | 0.8.0 | ReviewSummary, ValidationSummary | 2 |
| December 16, 2026 | 0.9.0 | MessageList, MessageComposer | 4 |
| December 17, 2026 | 0.10.0 | TestSummary, CoverageReport, ArtifactList, DiagnosticList | 4 |
| December 18, 2026 | 0.11.0 | Toggle, NumberStepper, SegmentedControl, TagInput | 4 |
| December 19, 2026 | 0.12.0 | BarChart, Histogram, Heatmap, PercentileSummary | 4 |
| December 20, 2026 | 0.13.0 | StageTimeline, DurationDiff, RetryHistory, CacheReport | 4 |
| December 21, 2026 | 0.14.0 | RolloutStatus, TrafficSplit, VersionMatrix, CapacityReport | 4 |
| December 22, 2026 | 0.15.0 | ErrorBudget, CanaryComparison, SampleCoverage, ObservationWindow | 4 |

The configuration summaries were implemented on December 15 and published after midnight in India. Both components installed together in an empty directory using the public 0.8.0 installer. Both copied examples rendered, and both production reference pages and the changelog were available. Release CI, publishing and Vercel passed. [Feature PR](https://github.com/kamlesh723/InkUI/pull/10) · [Release PR](https://github.com/kamlesh723/InkUI/pull/11) · [CI](https://github.com/kamlesh723/InkUI/actions/runs/49627106077) · [Publish](https://github.com/kamlesh723/InkUI/actions/runs/49627105976)

Both terminal chat components installed from public npm 0.9.0 in an empty consumer directory and their documented examples ran. CI caught a rapid-navigation failure. The fix applies each scroll key to the latest anchor. The release commit passed CI, Publish and Vercel, and both production component pages and the changelog were verified. [Feature PR](https://github.com/kamlesh723/InkUI/pull/12) · [Release PR](https://github.com/kamlesh723/InkUI/pull/13) · [CI](https://github.com/kamlesh723/InkUI/actions/runs/49762844241) · [Publish](https://github.com/kamlesh723/InkUI/actions/runs/49762844326)

Next: exercise both components in a keyboard-driven support-chat recipe with focus switching and cancellation. The December 16 minimum has been reached.

## December 17 build monitor

All four components installed from public npm 0.10.0 in an empty directory. The copied docs examples rendered failed tests, line coverage targets, artifact budget overruns and diagnostics grouped by file. All 96 local tasks passed. The production changelog and all four reference pages were available. [Feature PR](https://github.com/kamlesh723/InkUI/pull/14) · [Release PR](https://github.com/kamlesh723/InkUI/pull/15) · [Release checks](https://github.com/kamlesh723/InkUI/commit/9ef4e9cd65f2bc409228b6edc8c017555f2aa830/checks)

Next: combine the reports with TaskList and LogView in the runnable build monitor recipe.

## December 18 configuration controls

All four controls installed from public npm 0.11.0 in an empty directory. The copied examples rendered, and the four production pages and changelog were verified. CI exposed a rapid tag submission issue. The fix preserves the latest draft between input events. Release CI, publishing and Vercel passed. [Feature PR](https://github.com/kamlesh723/InkUI/pull/16) · [Release PR](https://github.com/kamlesh723/InkUI/pull/17) · [Checks](https://github.com/kamlesh723/InkUI/commit/d2a1d0de5390ae7f7ae4096a2c1752a53b04241a/checks)

Next: combine the controls with ValidationSummary and ReviewSummary in a configuration wizard recipe that preserves answers across steps.

## December 19 terminal metrics

All four charts installed from public npm 0.12.0 in an empty directory and their copied examples ran. Verified category scaling, bucket boundaries, activity across time slots and nearest-rank percentiles. All 112 local tasks passed. Release CI, publishing, Vercel, the production changelog and all four reference pages passed verification. [Feature PR](https://github.com/kamlesh723/InkUI/pull/18) · [Release PR](https://github.com/kamlesh723/InkUI/pull/19) · [Checks](https://github.com/kamlesh723/InkUI/commit/562f20b44fe3be2604a8d118b9cf1de10aa74747/checks)

Next: use recorded build durations to demonstrate slow stages and tail latency in the build-monitor recipe.
