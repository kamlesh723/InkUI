# @inkui-cli/cli

## 0.15.0

### Minor Changes

- a9a627c: Add ErrorBudget, CanaryComparison, SampleCoverage and ObservationWindow for reviewing canary rollouts.

## 0.14.0

### Minor Changes

- 1c31a6e: Add RolloutStatus, TrafficSplit, VersionMatrix and CapacityReport for deployment dashboards.

## 0.13.0

### Minor Changes

- 7774de0: Add StageTimeline, DurationDiff, RetryHistory and CacheReport to the installer and playground for investigating build performance.

## 0.12.1

### Patch Changes

- 01b1bcd: Link to the searchable live component gallery from the CLI README and show an example of Histogram output.

## 0.12.0

### Minor Changes

- e3af84d: Add BarChart, Histogram, Heatmap and PercentileSummary for terminal performance dashboards.

## 0.11.0

### Minor Changes

- 5ff2d55: Add Toggle, NumberStepper, SegmentedControl and TagInput for keyboard-driven terminal setup forms.

## 0.10.0

### Minor Changes

- 53b5649: Add TestSummary, CoverageReport, ArtifactList and DiagnosticList for reporting build results in terminal apps.

## 0.9.0

### Minor Changes

- d4a37ba: Add MessageList and MessageComposer for terminal chat history and multiline drafts.

## 0.8.0

### Minor Changes

- db2394b: Add ReviewSummary and ValidationSummary for reviewing configuration and explaining field errors in terminal setup flows.

## 0.7.0

### Minor Changes

- ab9a6bd: Add TaskList to the installer and playground. Copy it with `inkui add task-list` to show parallel jobs with individual statuses, elapsed times, and optional details.
- 788189f: Add CommandPalette to search terminal actions by label or keyword and select them with the keyboard.

## 0.6.1

### Patch Changes

- 87ac82f: Add a quick start and documentation links to the npm package page.

## 0.6.0

### Minor Changes

- ccf8fea: Add LogView to the installer and playground. Copy it with `inkui add log-view` to display streaming logs with severity labels, pause and resume tailing, and navigate a bounded history.

## 0.5.1

### Patch Changes

- 66288a0: Package all CLI runtime code and preserve existing component source when running `inkui add`. Pass `--overwrite` to replace component files. Failed installs now return a nonzero exit status. The theme builder uses the copied theme types when available, and the playground passes clipboard text directly to the platform clipboard utility.

  Confirm accepts a `focus` prop so inactive prompts, including the playground preview, leave keyboard input to the active UI.

## 0.5.0

### Minor Changes

- 4fb850b: Fix standalone CLI distribution

## 0.3.0

### Minor Changes

- Add `npx inkui theme` — interactive visual theme builder with live preview, color cycling, and inkui.theme.ts export

## 0.2.0

### Minor Changes

- 506d222: Add interactive playground command (`npx inkui playground`) — terminal Storybook with live prop editor, code preview, and clipboard copy
