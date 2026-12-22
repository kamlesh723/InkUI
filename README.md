<h1 align="center">InkUI</h1>

<p align="center">
  <strong>shadcn/ui for the terminal.</strong><br/>
  Copy-paste components for <a href="https://github.com/vadimdemedes/ink">Ink</a> — the React renderer for CLIs.
</p>

<p align="center">
  <a href="https://inkui-lib.vercel.app">inkui-lib.vercel.app</a> ·
  <a href="https://inkui-lib.vercel.app/docs/getting-started/introduction">Docs</a> ·
  <a href="https://inkui-lib.vercel.app/components">Live previews</a>
</p>

<p align="center">
  <a href="https://github.com/kamlesh723/InkUI/actions/workflows/ci.yml">
    <img src="https://github.com/kamlesh723/InkUI/actions/workflows/ci.yml/badge.svg" alt="CI">
  </a>
  <a href="https://www.npmjs.com/package/@inkui-cli/inkui">
    <img src="https://img.shields.io/npm/v/@inkui-cli%2Finkui?label=npm&color=06B6D4" alt="npm">
  </a>
  <a href="https://www.npmjs.com/package/@inkui-cli/inkui">
    <img src="https://img.shields.io/npm/dm/@inkui-cli%2Finkui?label=downloads&color=06B6D4" alt="downloads">
  </a>
  <img src="https://img.shields.io/badge/TypeScript-5.4+-3178c6?logo=typescript&logoColor=white" alt="TypeScript">
  <img src="https://img.shields.io/badge/Ink-6.x-61dafb?logo=react&logoColor=white" alt="Ink 6">
  <a href="LICENSE">
    <img src="https://img.shields.io/badge/License-MIT-blue.svg" alt="MIT License">
  </a>
</p>

<br/>

<img src="./demo.gif" alt="InkUI component showcase" width="100%" />

<br/>

---

## Try a component

[Browse the live gallery](https://inkui-lib.vercel.app/components) or [switch datasets in Histogram](https://inkui-lib.vercel.app/docs/components/histogram).

For samples `[2, 5, 5, 10, 11]` and cutoffs `[5, 10]`, Histogram renders these bucket counts at width 6.

```text
≤ 5  3 ██████
> 5 and ≤ 10  1 ██
> 10  1 ██
```

```sh
npx @inkui-cli/inkui add histogram
```

## The idea

Every time you build a CLI in Ink you rewrite the same spinner, progress bar, and select menu. InkUI gives you a starting point — but instead of shipping a black-box library, it works like **[shadcn/ui](https://ui.shadcn.com/)**: you run one command and get the TypeScript source file in your own project.

```bash
npx @inkui-cli/inkui add spinner
```

```
./components/ui/spinner/
  ├── Spinner.tsx   ← your file now
  └── index.ts
```

```tsx
import { Spinner } from './components/ui/spinner';

<Spinner label="Deploying to production..." type="arc" />
```

The CLI copies the component into your project. You can edit it alongside your application code.

---

## Quick start

```bash
# See all available components
npx @inkui-cli/inkui list

# Add one component
npx @inkui-cli/inkui add spinner

# Add several at once
npx @inkui-cli/inkui add badge progress-bar table

# Add everything
npx @inkui-cli/inkui add --all
```

Install the React and Ink versions used by the components:

```bash
npm install ink@^6 react@^19
```

Copied Panel and SplitPane source additionally needs `npm install string-width@^7`.

---

## What you can build

[Run a build monitor from an empty directory](https://inkui-lib.vercel.app/docs/getting-started/build-monitor). The sample shows a failed job in TaskList and its error output in LogView.

See [inkui-lib.vercel.app](https://inkui-lib.vercel.app) for live animated demos of real CLIs built with InkUI — **DeployKit**, **AuditShield**, and **DevDash** — each assembled from InkUI components with side-by-side terminal previews and one-line install commands.

---

## Components

**63 components, plus four terminal hooks.**

### Phase 1 & 2 — Foundations

| Component | What it does | Install |
|---|---|---|
| [**Spinner**](https://inkui-lib.vercel.app/docs/components/spinner) | Animated spinner — `dots` `line` `arc` `bounce` | `npx @inkui-cli/inkui add spinner` |
| [**Badge**](https://inkui-lib.vercel.app/docs/components/badge) | Status chip — `default` `success` `warning` `error` `info` | `npx @inkui-cli/inkui add badge` |
| [**ProgressBar**](https://inkui-lib.vercel.app/docs/components/progress-bar) | Fill bar with `%`, auto-sizes to terminal width | `npx @inkui-cli/inkui add progress-bar` |
| [**TextInput**](https://inkui-lib.vercel.app/docs/components/text-input) | Cursor, arrows, backspace, placeholder, password mask | `npx @inkui-cli/inkui add text-input` |
| [**Select**](https://inkui-lib.vercel.app/docs/components/select) | Arrow-key single-select, skips disabled items, generic `Select<T>` | `npx @inkui-cli/inkui add select` |
| [**MultiSelect**](https://inkui-lib.vercel.app/docs/components/multi-select) | Space-to-toggle checkboxes, pre-selection, generic `MultiSelect<T>` | `npx @inkui-cli/inkui add multi-select` |
| [**Table**](https://inkui-lib.vercel.app/docs/components/table) | Auto column widths, overflow truncation, 5 border styles | `npx @inkui-cli/inkui add table` |
| [**Dialog**](https://inkui-lib.vercel.app/docs/components/dialog) | Modal — title, message, keyboard-navigable action buttons | `npx @inkui-cli/inkui add dialog` |
| [**Toast**](https://inkui-lib.vercel.app/docs/components/toast) | Auto-dismissing notifications — `success` `warning` `error` `info` | `npx @inkui-cli/inkui add toast` |
| [**StatusIndicator**](https://inkui-lib.vercel.app/docs/components/status-indicator) | Animated dot + label for service/connection health | `npx @inkui-cli/inkui add status-indicator` |
| [**LoadingBar**](https://inkui-lib.vercel.app/docs/components/loading-bar) | Slim bar — indeterminate bounce or determinate `value` | `npx @inkui-cli/inkui add loading-bar` |
| [**Confirm**](https://inkui-lib.vercel.app/docs/components/confirm) | `y/N` prompt with default, resolves to static confirmation line | `npx @inkui-cli/inkui add confirm` |
| [**KeyHint**](https://inkui-lib.vercel.app/docs/components/key-hint) | Row of `[key] label` keyboard shortcut hints | `npx @inkui-cli/inkui add key-hint` |
| [**Divider**](https://inkui-lib.vercel.app/docs/components/divider) | Full-width separator — `single` `double` `dashed` `bold`, optional title | `npx @inkui-cli/inkui add divider` |
| [**Header**](https://inkui-lib.vercel.app/docs/components/header) | App header bar — `box` `line` `filled` styles, title + subtitle | `npx @inkui-cli/inkui add header` |
| [**Panel**](https://inkui-lib.vercel.app/docs/components/panel) | Bordered panel with optional title + `SplitPane` for split layouts | `npx @inkui-cli/inkui add panel` |

### Phase 3A — Layout & Navigation

| Component | What it does | Install |
|---|---|---|
| [**ScrollArea**](https://inkui-lib.vercel.app/docs/components/scroll-area) | Scrollable region with visible scrollbar, keyboard nav (`↑↓ g G`) | `npx @inkui-cli/inkui add scroll-area` |
| [**LogView**](https://inkui-lib.vercel.app/docs/components/log-view) | Follow build logs with severity labels, pause/resume, and bounded scrollback | `npx @inkui-cli/inkui add log-view` |
| [**Tabs**](https://inkui-lib.vercel.app/docs/components/tabs) | Tab panels — `underline` `boxed` `pills`, badge counts, disabled tabs | `npx @inkui-cli/inkui add tabs` |
| [**Accordion**](https://inkui-lib.vercel.app/docs/components/accordion) | Expand/collapse sections, single or multiple open, keyboard nav | `npx @inkui-cli/inkui add accordion` |

### Phase 3B — AI-Era Components

| Component | What it does | Install |
|---|---|---|
| [**StreamingText**](https://inkui-lib.vercel.app/docs/components/streaming-text) | Token-by-token LLM output with blinking cursor and `onComplete` | `npx @inkui-cli/inkui add streaming-text` |
| [**TokenCounter**](https://inkui-lib.vercel.app/docs/components/token-counter) | Token budget bar — green→yellow→red as usage climbs | `npx @inkui-cli/inkui add token-counter` |
| [**CodeBlock**](https://inkui-lib.vercel.app/docs/components/code-block) | Syntax highlighting, line numbers, title, 13 languages — no external deps | `npx @inkui-cli/inkui add code-block` |
| [**DiffView**](https://inkui-lib.vercel.app/docs/components/diff-view) | Unified diff with LCS algorithm — add/remove highlighting, context lines | `npx @inkui-cli/inkui add diff-view` |
| [**Typewriter**](https://inkui-lib.vercel.app/docs/components/typewriter) | Character-by-character animation — speed, delay, loop | `npx @inkui-cli/inkui add typewriter` |

### Phase 3C — Data & Power

| Component | What it does | Install |
|---|---|---|
| [**TreeView**](https://inkui-lib.vercel.app/docs/components/tree-view) | Collapsible tree — vim keys, guide lines, expand/collapse state | `npx @inkui-cli/inkui add tree-view` |
| [**Autocomplete**](https://inkui-lib.vercel.app/docs/components/autocomplete) | Live-filter input with dropdown, Tab-to-complete, Esc to clear | `npx @inkui-cli/inkui add autocomplete` |
| [**Stepper**](https://inkui-lib.vercel.app/docs/components/stepper) | Multi-step wizard progress — horizontal/vertical, completed/error states | `npx @inkui-cli/inkui add stepper` |
| [**TaskList**](https://inkui-lib.vercel.app/docs/components/task-list) | Parallel jobs with status, elapsed time, and optional details | `npx @inkui-cli/inkui add task-list` |
| [**MessageList**](https://inkui-lib.vercel.app/docs/components/message-list) | Browse streaming chat history | `npx @inkui-cli/inkui add message-list` |
| [**MessageComposer**](https://inkui-lib.vercel.app/docs/components/message-composer) | Edit and submit multiline drafts | `npx @inkui-cli/inkui add message-composer` |
| [**TestSummary**](https://inkui-lib.vercel.app/docs/components/test-summary) | Summarize test outcomes and list failing cases | `npx @inkui-cli/inkui add test-summary` |
| [**CoverageReport**](https://inkui-lib.vercel.app/docs/components/coverage-report) | Compare covered lines against per-file targets | `npx @inkui-cli/inkui add coverage-report` |
| [**ArtifactList**](https://inkui-lib.vercel.app/docs/components/artifact-list) | Display build output sizes and budget overruns | `npx @inkui-cli/inkui add artifact-list` |
| [**DiagnosticList**](https://inkui-lib.vercel.app/docs/components/diagnostic-list) | Group compiler errors and warnings by source file | `npx @inkui-cli/inkui add diagnostic-list` |
| [**Toggle**](https://inkui-lib.vercel.app/docs/components/toggle) | Switch a setting on or off | `npx @inkui-cli/inkui add toggle` |
| [**NumberStepper**](https://inkui-lib.vercel.app/docs/components/number-stepper) | Adjust a bounded integer with arrow keys | `npx @inkui-cli/inkui add number-stepper` |
| [**SegmentedControl**](https://inkui-lib.vercel.app/docs/components/segmented-control) | Choose one option in a horizontal row | `npx @inkui-cli/inkui add segmented-control` |
| [**TagInput**](https://inkui-lib.vercel.app/docs/components/tag-input) | Collect editable tags without a predefined list | `npx @inkui-cli/inkui add tag-input` |
| [**BarChart**](https://inkui-lib.vercel.app/docs/components/bar-chart) | Compare category totals on a common scale | `npx @inkui-cli/inkui add bar-chart` |
| [**Histogram**](https://inkui-lib.vercel.app/docs/components/histogram) | Count samples in threshold buckets | `npx @inkui-cli/inkui add histogram` |
| [**Heatmap**](https://inkui-lib.vercel.app/docs/components/heatmap) | Compare activity across rows and time slots | `npx @inkui-cli/inkui add heatmap` |
| [**StageTimeline**](https://inkui-lib.vercel.app/docs/components/stage-timeline) | See overlapping build stages on a shared time axis | `npx @inkui-cli/inkui add stage-timeline` |
| [**DurationDiff**](https://inkui-lib.vercel.app/docs/components/duration-diff) | Compare stage times with a previous build | `npx @inkui-cli/inkui add duration-diff` |
| [**RetryHistory**](https://inkui-lib.vercel.app/docs/components/retry-history) | Inspect failed attempts and retry delays | `npx @inkui-cli/inkui add retry-history` |
| [**RolloutStatus**](https://inkui-lib.vercel.app/docs/components/rollout-status) | Show ready replicas per service and rollout state | `npx @inkui-cli/inkui add rollout-status` |
| [**TrafficSplit**](https://inkui-lib.vercel.app/docs/components/traffic-split) | Compare configured traffic allocation by target | `npx @inkui-cli/inkui add traffic-split` |
| [**VersionMatrix**](https://inkui-lib.vercel.app/docs/components/version-matrix) | Compare deployed and desired versions across environments | `npx @inkui-cli/inkui add version-matrix` |
| [**ErrorBudget**](https://inkui-lib.vercel.app/docs/components/error-budget) | Show remaining permitted failures for an observation window | `npx @inkui-cli/inkui add error-budget` |
| [**CanaryComparison**](https://inkui-lib.vercel.app/docs/components/canary-comparison) | Compare error rates for stable and canary requests | `npx @inkui-cli/inkui add canary-comparison` |
| [**SampleCoverage**](https://inkui-lib.vercel.app/docs/components/sample-coverage) | Show which deployment regions have enough observations | `npx @inkui-cli/inkui add sample-coverage` |
| [**ObservationWindow**](https://inkui-lib.vercel.app/docs/components/observation-window) | Show time remaining before a rollout can be reviewed | `npx @inkui-cli/inkui add observation-window` |
| [**CapacityReport**](https://inkui-lib.vercel.app/docs/components/capacity-report) | Show deployment headroom against per-resource limits | `npx @inkui-cli/inkui add capacity-report` |
| [**CacheReport**](https://inkui-lib.vercel.app/docs/components/cache-report) | Track build cache hits and misses by stage | `npx @inkui-cli/inkui add cache-report` |
| [**PercentileSummary**](https://inkui-lib.vercel.app/docs/components/percentile-summary) | Report median and tail latency from raw samples | `npx @inkui-cli/inkui add percentile-summary` |
| [**ReviewSummary**](https://inkui-lib.vercel.app/docs/components/review-summary) | Review configuration before confirming | `npx @inkui-cli/inkui add review-summary` |
| [**ValidationSummary**](https://inkui-lib.vercel.app/docs/components/validation-summary) | Show field errors and correction hints | `npx @inkui-cli/inkui add validation-summary` |
| [**CommandPalette**](https://inkui-lib.vercel.app/docs/components/command-palette) | Keyboard-searchable terminal actions | `npx @inkui-cli/inkui add command-palette` |
| [**DataTable**](https://inkui-lib.vercel.app/docs/components/data-table) | Sort, filter, paginate, select rows — keyboard driven | `npx @inkui-cli/inkui add data-table` |
| [**Gauge**](https://inkui-lib.vercel.app/docs/components/gauge) | Metric bar with color thresholds — bar/arc/ring variants | `npx @inkui-cli/inkui add gauge` |
| [**Sparkline**](https://inkui-lib.vercel.app/docs/components/sparkline) | Inline `▁▂▃▄▅▆▇█` mini chart — live time-series, auto-downsampling | `npx @inkui-cli/inkui add sparkline` |
| [**Markdown**](https://inkui-lib.vercel.app/docs/components/markdown) | Terminal Markdown — headings, lists, bold/italic, code, blockquotes | `npx @inkui-cli/inkui add markdown` |
| [**JSONViewer**](https://inkui-lib.vercel.app/docs/components/json-viewer) | Interactive JSON explorer — expand/collapse, syntax colors, vim nav | `npx @inkui-cli/inkui add json-viewer` |

### Phase 3D — Hooks

| Hook | What it does | Install |
|---|---|---|
| **useFocusManager** | Register/unregister focus regions, cycle with Tab | `npx @inkui-cli/inkui add hooks` |
| **useKeyBindings** | Declarative key binding map with priority and context | `npx @inkui-cli/inkui add hooks` |
| **useTerminalSize** | Live terminal `columns`/`rows` with resize tracking | `npx @inkui-cli/inkui add hooks` |
| **useAsync** | Async data fetching with `loading`/`data`/`error` state | `npx @inkui-cli/inkui add hooks` |

---

## API reference

Browse the component reference in the [docs sidebar](https://inkui-lib.vercel.app/docs/components/spinner).

Quick reference for the original 16 components is below. For Phase 3 components, see the docs site.

---

### Spinner

```tsx
import { Spinner } from './components/ui/spinner';

<Spinner label="Resolving packages..." />
<Spinner type="arc"    label="Uploading..."  />
<Spinner type="line"   label="Building..."   interval={40} />
<Spinner type="bounce" label="Connecting..." />
```

| Prop | Type | Default | Description |
|---|---|---|---|
| `label` | `string` | `''` | Text shown after the frame |
| `type` | `'dots' \| 'line' \| 'arc' \| 'bounce'` | `'dots'` | Animation style |
| `interval` | `number` | `80` | Frame speed in ms |
| `theme` | `InkUITheme` | `darkTheme` | Color theme |

---

### Badge

```tsx
import { Badge } from './components/ui/badge';

<Badge variant="success">deployed</Badge>
<Badge variant="warning">degraded</Badge>
<Badge variant="error">failed</Badge>
<Badge variant="info">queued</Badge>
<Badge variant="default">v0.5.0</Badge>
```

| Prop | Type | Default | Description |
|---|---|---|---|
| `children` | `string` | *required* | Label text |
| `variant` | `'default' \| 'success' \| 'warning' \| 'error' \| 'info'` | `'default'` | Color style |
| `theme` | `InkUITheme` | `darkTheme` | Color theme |

---

### ProgressBar

```tsx
import { ProgressBar } from './components/ui/progress-bar';

const [progress, setProgress] = useState(0);

<ProgressBar value={progress} label="Downloading" />
<ProgressBar value={66} width={40} showPercent={false} />
```

| Prop | Type | Default | Description |
|---|---|---|---|
| `value` | `number` | *required* | 0–100 |
| `label` | `string` | — | Left-side label |
| `showPercent` | `boolean` | `true` | Show `%` on the right |
| `width` | `number` | auto | Fixed bar width in columns |
| `theme` | `InkUITheme` | `darkTheme` | Color theme |

---

### TextInput

```tsx
import { TextInput } from './components/ui/text-input';

const [name, setName] = useState('');

<TextInput
  label="Name"
  value={name}
  onChange={setName}
  onSubmit={(v) => console.log('submitted:', v)}
  placeholder="Enter your name"
/>

// Password — masks as *
<TextInput value={pass} onChange={setPass} password label="Token" />
```

| Prop | Type | Default | Description |
|---|---|---|---|
| `value` | `string` | *required* | Controlled value |
| `onChange` | `(v: string) => void` | *required* | Called on every keystroke |
| `onSubmit` | `(v: string) => void` | — | Called on Enter |
| `placeholder` | `string` | `''` | Shown when empty |
| `password` | `boolean` | `false` | Mask input as `*` |
| `focus` | `boolean` | `true` | Whether this field is active |
| `label` | `string` | — | Left-side label |
| `theme` | `InkUITheme` | `darkTheme` | Color theme |

---

### Select

```tsx
import { Select } from './components/ui/select';
import type { SelectItem } from './components/ui/select';

type Framework = 'react' | 'vue' | 'svelte';

const items: SelectItem<Framework>[] = [
  { label: 'React',   value: 'react' },
  { label: 'Vue',     value: 'vue' },
  { label: 'Svelte',  value: 'svelte' },
  { label: 'Angular', value: 'angular' as any, disabled: true },
];

<Select items={items} onSelect={(item) => console.log(item.value)} />
```

Keys: `↑ ↓` navigate · `Enter` confirm · disabled items are skipped automatically.

| Prop | Type | Default | Description |
|---|---|---|---|
| `items` | `SelectItem<T>[]` | *required* | Option list |
| `onSelect` | `(item: SelectItem<T>) => void` | *required* | Called on confirm |
| `focus` | `boolean` | `true` | Whether this component is active |
| `theme` | `InkUITheme` | `darkTheme` | Color theme |

---

### MultiSelect

```tsx
import { MultiSelect } from './components/ui/multi-select';

<MultiSelect
  items={[
    { label: 'TypeScript', value: 'ts' },
    { label: 'ESLint',     value: 'eslint' },
    { label: 'Prettier',   value: 'prettier' },
    { label: 'Husky',      value: 'husky', disabled: true },
  ]}
  defaultSelected={['ts', 'eslint']}
  onSubmit={(selected) => console.log(selected.map((s) => s.value))}
/>
```

Keys: `↑ ↓` navigate · `Space` toggle `◯/◉` · `Enter` confirm.

| Prop | Type | Default | Description |
|---|---|---|---|
| `items` | `MultiSelectItem<T>[]` | *required* | Option list |
| `onSubmit` | `(selected: MultiSelectItem<T>[]) => void` | *required* | Called on confirm |
| `defaultSelected` | `T[]` | `[]` | Pre-selected values |
| `focus` | `boolean` | `true` | Whether this component is active |
| `theme` | `InkUITheme` | `darkTheme` | Color theme |

---

### Table

```tsx
import { Table } from './components/ui/table';
import type { TableColumn } from './components/ui/table';

type Package = { name: string; version: string; size: string };

const columns: TableColumn<Package>[] = [
  { key: 'name',    header: 'Package', align: 'left'   },
  { key: 'version', header: 'Version', align: 'center' },
  { key: 'size',    header: 'Size',    align: 'right'  },
];

const data: Package[] = [
  { name: '@inkui-cli/spinner', version: '0.1.0', size: '837 B' },
  { name: '@inkui-cli/table',   version: '0.1.0', size: '4.1 KB' },
];

// Border styles: 'single' | 'double' | 'rounded' | 'bold' | 'ascii'
<Table columns={columns} data={data} borderStyle="rounded" />
```

Columns auto-size to content. Cells that overflow are truncated with `…`. Table shrinks to fit terminal width automatically.

| Prop | Type | Default | Description |
|---|---|---|---|
| `columns` | `TableColumn<T>[]` | *required* | Column definitions |
| `data` | `T[]` | *required* | Row data |
| `borderStyle` | `'single' \| 'double' \| 'rounded' \| 'bold' \| 'ascii'` | `'single'` | Border style |
| `theme` | `InkUITheme` | `darkTheme` | Color theme |

---

### Dialog

```tsx
import { Dialog } from './components/ui/dialog';

const [open, setOpen] = useState(true);

<Dialog
  isOpen={open}
  title="Deploy to production?"
  message="This will push changes to all users."
  actions={[
    { label: 'Cancel',  value: 'cancel'  },
    { label: 'Deploy',  value: 'deploy'  },
  ]}
  onAction={(action) => {
    if (action.value === 'deploy') runDeploy();
    setOpen(false);
  }}
  onDismiss={() => setOpen(false)}
  borderStyle="rounded"
/>
```

Keys: `← →` navigate actions · `Enter` confirm · `Escape` dismiss.

| Prop | Type | Default | Description |
|---|---|---|---|
| `isOpen` | `boolean` | *required* | Whether the dialog renders |
| `title` | `string` | — | Bold title line |
| `message` | `string` | *required* | Body text (supports `\n`) |
| `actions` | `DialogAction[]` | *required* | Button definitions |
| `onAction` | `(action: DialogAction) => void` | *required* | Called on confirm |
| `onDismiss` | `() => void` | — | Called on Escape |
| `borderStyle` | `BorderStyle` | `'rounded'` | Border style |
| `focus` | `boolean` | `true` | Whether dialog is active |
| `theme` | `InkUITheme` | `darkTheme` | Color theme |

---

### Toast

```tsx
import { useToast, ToastStack } from './components/ui/toast';

export default function App() {
  const { toasts, show, dismiss } = useToast();
  return (
    <>
      <MyApp onAction={() => show('Deployed!', 'success')} />
      <ToastStack toasts={toasts} onDismiss={dismiss} />
    </>
  );
}
```

`useToast` API: `show(message, variant?, duration?)` · `dismiss(id)` · returns `toasts[]`

| Prop | Type | Default | Description |
|---|---|---|---|
| `message` | `string` | *required* | Notification text |
| `variant` | `'success' \| 'warning' \| 'error' \| 'info'` | `'info'` | Color and icon |
| `duration` | `number` | `3000` | ms before auto-dismiss. `0` = permanent |
| `onDismiss` | `() => void` | — | Called when dismissed |
| `theme` | `InkUITheme` | `darkTheme` | Color theme |

---

### StatusIndicator

```tsx
import { StatusIndicator } from './components/ui/status-indicator';

<StatusIndicator status="online"  label="API Gateway" />
<StatusIndicator status="loading" label="Syncing database..." />
<StatusIndicator status="error"   label="Redis connection failed" />
<StatusIndicator status="offline" label="CDN node 3" />
```

| Prop | Type | Default | Description |
|---|---|---|---|
| `status` | `'online' \| 'offline' \| 'loading' \| 'warning' \| 'error' \| 'idle'` | *required* | Status value |
| `label` | `string` | *required* | Description text |
| `pulse` | `boolean` | auto for `loading` | Animate the dot |
| `theme` | `InkUITheme` | `darkTheme` | Color theme |

---

### LoadingBar

```tsx
import { LoadingBar } from './components/ui/loading-bar';

// Indeterminate
<LoadingBar />

// Determinate
<LoadingBar value={progress} />
<LoadingBar value={65} width={40} color="#A855F7" />
```

| Prop | Type | Default | Description |
|---|---|---|---|
| `value` | `number` | — | 0–100. Omit for indeterminate mode |
| `width` | `number` | terminal width | Bar width in columns |
| `color` | `string` | theme primary | Bar fill color |
| `theme` | `InkUITheme` | `darkTheme` | Color theme |

---

### Confirm

```tsx
import { Confirm } from './components/ui/confirm';

<Confirm
  message="Deploy to production?"
  defaultValue={false}
  onConfirm={deploy}
  onCancel={() => setStep('cancelled')}
/>
// Output: ? Deploy to production? (y/N) █
```

Keys: `y/Y` confirm · `n/N/Esc` cancel · `Enter` use default.

| Prop | Type | Default | Description |
|---|---|---|---|
| `message` | `string` | *required* | Question to display |
| `defaultValue` | `boolean` | `false` | `true` = Y default, `false` = N default |
| `onConfirm` | `() => void` | *required* | Called on confirmation |
| `onCancel` | `() => void` | — | Called on cancellation |
| `focus` | `boolean` | `true` | Whether the prompt captures keyboard input |
| `theme` | `InkUITheme` | `darkTheme` | Color theme |

---

### KeyHint

```tsx
import { KeyHint } from './components/ui/key-hint';

<KeyHint keys={[
  { key: '↑↓',    label: 'Navigate' },
  { key: 'Enter', label: 'Select'   },
  { key: 'Esc',   label: 'Cancel'   },
]} />
// Output: [↑↓] Navigate  [Enter] Select  [Esc] Cancel
```

| Prop | Type | Default | Description |
|---|---|---|---|
| `keys` | `{ key: string; label: string }[]` | *required* | Hint items |
| `theme` | `InkUITheme` | `darkTheme` | Color theme |

---

### Divider

```tsx
import { Divider } from './components/ui/divider';

<Divider />                           // ────────────────────────────
<Divider style="double" />            // ════════════════════════════
<Divider style="dashed" />            // ╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌
<Divider style="bold" />              // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━
<Divider title="Configuration" />     // ── Configuration ───────────
```

| Prop | Type | Default | Description |
|---|---|---|---|
| `title` | `string` | — | Optional label in the line |
| `style` | `'single' \| 'double' \| 'dashed' \| 'bold'` | `'single'` | Line character style |
| `width` | `number` | terminal width | Total width in columns |
| `theme` | `InkUITheme` | `darkTheme` | Color theme |

---

### Header

```tsx
import { Header } from './components/ui/header';

<Header title="MyApp" version="1.2.0" style="box" subtitle="Deploy tool" />
// ┌─── MyApp v1.2.0 ─────────────────────────────────────────┐
// │ Deploy tool                                               │
// └───────────────────────────────────────────────────────────┘

<Header title="MyApp" version="1.2.0" style="line" />
// ══ MyApp v1.2.0 ════════════════════════════════════════════

<Header title="MyApp" style="filled" />
// ██ MyApp ████████████████████████████████████████████████████
```

| Prop | Type | Default | Description |
|---|---|---|---|
| `title` | `string` | *required* | Application name |
| `version` | `string` | — | Version string — displayed as `v{version}` |
| `subtitle` | `string` | — | Second line inside box or below line |
| `style` | `'box' \| 'line' \| 'filled'` | `'box'` | Visual style |
| `align` | `'left' \| 'center'` | `'left'` | Title alignment |
| `theme` | `InkUITheme` | `darkTheme` | Color theme |

---

## Theming

Every component accepts a `theme` prop. InkUI ships `darkTheme` and `lightTheme` out of the box, or you can build your own in seconds.

```tsx
// If you used npx @inkui-cli/inkui add (copy-paste model) — import from the copied _core.ts:
import { darkTheme, lightTheme } from './components/ui/_core';
import type { InkUITheme } from './components/ui/_core';

// If you installed via npm (import from package):
// import { darkTheme, lightTheme } from '@inkui-cli/core';

// Built-ins
<Spinner theme={darkTheme} />
<Spinner theme={lightTheme} />

// Custom theme — or use `npx @inkui-cli/inkui theme` for a visual builder
const myTheme: InkUITheme = {
  colors: {
    primary:     'magenta',
    secondary:   'cyan',
    success:     'green',
    warning:     'yellow',
    error:       'red',
    info:        'blue',
    muted:       'gray',
    text:        'white',
    textInverse: 'black',
    border:      'gray',
    focus:       'magenta',
    selection:   'cyan',
  },
  border: 'rounded',
};

<Table theme={myTheme} borderStyle={myTheme.border} columns={cols} data={rows} />
```

Color values are passed directly to Ink's `<Text color="">` — named colors, `#rrggbb` hex, or `rgb(r,g,b)`. No chalk, no ANSI escape codes, no cross-platform headaches.

Run `npx @inkui-cli/inkui theme` for an interactive visual theme builder in the terminal.

---

## Requirements

| Dependency | Version |
|---|---|
| Node.js | `>=20` |
| React | `^19.0.0` |
| Ink | `^6.0.0` |
| TypeScript | `^5.4.0` *(recommended)* |

Your project supplies React and Ink.

---

## How the CLI works

```bash
npx @inkui-cli/inkui add table
```

1. Looks up `table` in the built-in registry
2. Reads `Table.tsx` and `index.ts` from the CLI's bundled registry
3. Writes the source into `./components/ui/table/` and creates `./components/ui/_core.ts` if needed

Running `add` again fills in missing files and keeps existing files. To replace a component's files, run `npx @inkui-cli/inkui add table --overwrite`. The shared `_core.ts` keeps your theme edits.

---

## Local development

```bash
# Clone
git clone https://github.com/kamlesh723/InkUI.git && cd InkUI

# Install (pnpm required)
pnpm install

# Build all packages
pnpm build

# Run all tests
pnpm test

# Run tests for a single package
cd packages/spinner && pnpm test

# Run a component demo
cd packages/spinner && pnpm demo

# Run the CLI locally
cd apps/cli && pnpm demo        # inkui list
cd apps/cli && pnpm demo:add    # inkui add spinner

# Run the docs site
cd apps/docs && pnpm dev        # Next.js on :3000
```

---

## Contributing

See the [maintenance agent guide](MAINTENANCE_AGENT.md) for component selection, release checks and failure recovery.

- **Bug fixes** — open a PR directly
- **New components** — open an issue first to discuss the API shape
- **Theme additions** — PRs welcome

```bash
pnpm build   # must pass
pnpm test    # must pass
```

---

## License

MIT — [Kamlesh Yadav](https://github.com/kamlesh723)
