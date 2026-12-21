import { fileURLToPath } from 'node:url';
import { join, dirname } from 'node:path';

const _dir         = dirname(fileURLToPath(import.meta.url));
const registryRoot = join(_dir, '..', 'registry');

export interface RegistryEntry {
  /** Short description shown in `inkui list` */
  description: string;
  /** Source file names inside packages/<name>/src/ */
  files: string[];
  /** npm packages the user must install alongside the component */
  peerDeps?: string[];
}

export const REGISTRY: Record<string, RegistryEntry> = {
  spinner: {
    description: 'Animated spinner — dots, line, arc, bounce styles',
    files: ['Spinner.tsx', 'index.ts'],
  },
  badge: {
    description: 'Status badge — default / success / warning / error / info',
    files: ['Badge.tsx', 'index.ts'],
  },
  'progress-bar': {
    description: 'Progress bar with fill chars, percent display, auto terminal width',
    files: ['ProgressBar.tsx', 'index.ts'],
  },
  'text-input': {
    description: 'Text input — cursor, backspace, arrow keys, placeholder, password',
    files: ['TextInput.tsx', 'index.ts'],
  },
  select: {
    description: 'Single-select menu with arrow navigation and disabled items',
    files: ['Select.tsx', 'index.ts'],
  },
  'multi-select': {
    description: 'Multi-select with space-toggle, set state, disabled items',
    files: ['MultiSelect.tsx', 'index.ts'],
  },
  table: {
    description: 'Data table — auto widths, overflow truncation, 5 border styles',
    files: ['Table.tsx', 'index.ts'],
  },
  dialog: {
    description: 'Modal dialog — title, message, action buttons, Escape to dismiss',
    files: ['Dialog.tsx', 'index.ts'],
  },
  toast: {
    description: 'Auto-dismissing notifications — success / warning / error / info',
    files: ['Toast.tsx', 'index.ts'],
  },
  'status-indicator': {
    description: 'Animated dot indicator for service/connection health',
    files: ['StatusIndicator.tsx', 'index.ts'],
  },
  'loading-bar': {
    description: 'Slim loading bar — indeterminate bounce or determinate value',
    files: ['LoadingBar.tsx', 'index.ts'],
  },
  confirm: {
    description: 'y/N confirmation prompt with default value',
    files: ['Confirm.tsx', 'index.ts'],
  },
  'key-hint': {
    description: 'Row of [key] label keyboard shortcut hints',
    files: ['KeyHint.tsx', 'index.ts'],
  },
  divider: {
    description: 'Full-width separator — single, double, dashed, bold, optional title',
    files: ['Divider.tsx', 'index.ts'],
  },
  header: {
    description: 'App header bar — box, line, filled styles with title and subtitle',
    files: ['Header.tsx', 'index.ts'],
  },
  panel: {
    description: 'Bordered panel with title — single, double, rounded, bold, ascii',
    files: ['Panel.tsx', 'index.ts'],
    peerDeps: ['string-width@^7'],
  },

  // ── Layout ────────────────────────────────────────────────────────────────
  'log-view': {
    description: 'Live logs with severity labels, pause/resume, and bounded scrollback',
    files: ['LogView.tsx', 'index.ts'],
  },
  'scroll-area': {
    description: 'Scrollable content region with visible scrollbar',
    files: ['ScrollArea.tsx', 'index.ts'],
  },
  tabs: {
    description: 'Keyboard-navigable tab panels with underline, boxed, pills variants',
    files: ['Tabs.tsx', 'index.ts'],
  },
  accordion: {
    description: 'Expandable/collapsible sections with keyboard navigation',
    files: ['Accordion.tsx', 'index.ts'],
  },

  // ── AI & Streaming ────────────────────────────────────────────────────────
  'streaming-text': {
    description: 'Token-by-token text rendering with blinking cursor for LLM streaming',
    files: ['StreamingText.tsx', 'index.ts'],
  },
  'token-counter': {
    description: 'Visual token usage display with budget bar — compact/detailed/minimal',
    files: ['TokenCounter.tsx', 'index.ts'],
  },
  'code-block': {
    description: 'Syntax-highlighted code display with line numbers — no external deps',
    files: ['CodeBlock.tsx', 'highlight.ts', 'index.ts'],
  },
  'diff-view': {
    description: 'Unified diff viewer with add/remove highlighting — LCS-based, no deps',
    files: ['DiffView.tsx', 'diff.ts', 'index.ts'],
  },
  typewriter: {
    description: 'Character-by-character text animation with configurable speed',
    files: ['Typewriter.tsx', 'index.ts'],
  },

  // ── Data & Power ──────────────────────────────────────────────────────────
  'tree-view': {
    description: 'Hierarchical collapsible tree with keyboard navigation',
    files: ['TreeView.tsx', 'index.ts'],
  },
  autocomplete: {
    description: 'Text input with filtered dropdown suggestions',
    files: ['Autocomplete.tsx', 'index.ts'],
  },
  stepper: {
    description: 'Multi-step wizard flow with visual progress indicator',
    files: ['Stepper.tsx', 'index.ts'],
  },
  'message-list': {
    description: 'Browse streaming chat history',
    files: ['MessageList.tsx', 'index.ts'],
  },
  'message-composer': {
    description: 'Edit and submit multiline drafts',
    files: ['MessageComposer.tsx', 'index.ts'],
  },
  'test-summary': {
    description: 'Summarize test outcomes and list failing cases',
    files: ['TestSummary.tsx', 'index.ts'],
  },
  'coverage-report': {
    description: 'Compare covered lines against per-file targets',
    files: ['CoverageReport.tsx', 'index.ts'],
  },
  'artifact-list': {
    description: 'Display build output sizes and budget overruns',
    files: ['ArtifactList.tsx', 'index.ts'],
  },
  'diagnostic-list': {
    description: 'Group compiler errors and warnings by source file',
    files: ['DiagnosticList.tsx', 'index.ts'],
  },
  'toggle': {
    description: 'Switch a setting on or off',
    files: ['Toggle.tsx', 'index.ts'],
  },
  'number-stepper': {
    description: 'Adjust a bounded integer with arrow keys',
    files: ['NumberStepper.tsx', 'index.ts'],
  },
  'segmented-control': {
    description: 'Choose one option in a horizontal row',
    files: ['SegmentedControl.tsx', 'index.ts'],
  },
  'tag-input': {
    description: 'Collect editable tags without a predefined list',
    files: ['TagInput.tsx', 'index.ts'],
  },
  'bar-chart': {
    description: 'Compare category totals on a common scale',
    files: ['BarChart.tsx', 'index.ts'],
  },
  'histogram': {
    description: 'Count samples in threshold buckets',
    files: ['Histogram.tsx', 'index.ts'],
  },
  'heatmap': {
    description: 'Compare activity across rows and time slots',
    files: ['Heatmap.tsx', 'index.ts'],
  },
  'stage-timeline': {
    description: 'See overlapping build stages on a shared time axis',
    files: ['StageTimeline.tsx', 'index.ts'],
  },
  'duration-diff': {
    description: 'Compare stage times with a previous build',
    files: ['DurationDiff.tsx', 'index.ts'],
  },
  'retry-history': {
    description: 'Inspect failed attempts and retry delays',
    files: ['RetryHistory.tsx', 'index.ts'],
  },
  'rollout-status': {
    description: 'Show ready replicas per service and rollout state',
    files: ['RolloutStatus.tsx', 'index.ts'],
  },
  'traffic-split': {
    description: 'Compare configured traffic allocation by target',
    files: ['TrafficSplit.tsx', 'index.ts'],
  },
  'version-matrix': {
    description: 'Compare deployed and desired versions across environments',
    files: ['VersionMatrix.tsx', 'index.ts'],
  },
  'error-budget': {
    description: 'Show remaining permitted failures for an observation window',
    files: ['ErrorBudget.tsx', 'index.ts'],
  },
  'canary-comparison': {
    description: 'Compare error rates for stable and canary requests',
    files: ['CanaryComparison.tsx', 'index.ts'],
  },
  'sample-coverage': {
    description: 'Show which deployment regions have enough observations',
    files: ['SampleCoverage.tsx', 'index.ts'],
  },
  'observation-window': {
    description: 'Show time remaining before a rollout can be reviewed',
    files: ['ObservationWindow.tsx', 'index.ts'],
  },
  'capacity-report': {
    description: 'Show deployment headroom against per-resource limits',
    files: ['CapacityReport.tsx', 'index.ts'],
  },
  'cache-report': {
    description: 'Track build cache hits and misses by stage',
    files: ['CacheReport.tsx', 'index.ts'],
  },
  'percentile-summary': {
    description: 'Report median and tail latency from raw samples',
    files: ['PercentileSummary.tsx', 'index.ts'],
  },
  'review-summary': {
    description: 'Review configuration before confirming',
    files: ['ReviewSummary.tsx', 'index.ts'],
  },
  'validation-summary': {
    description: 'Show field errors and correction hints',
    files: ['ValidationSummary.tsx', 'index.ts'],
  },
  'command-palette': {
    description: 'Search and run terminal actions with the keyboard',
    files: ['CommandPalette.tsx', 'index.ts'],
  },
  'task-list': {
    description: 'Parallel jobs with individual statuses, elapsed times, and optional details',
    files: ['TaskList.tsx', 'index.ts'],
  },
  'data-table': {
    description: 'Interactive table with sorting, filtering, and pagination',
    files: ['DataTable.tsx', 'index.ts'],
  },
  gauge: {
    description: 'Semicircular or linear metric gauge — bar, arc, ring variants',
    files: ['Gauge.tsx', 'index.ts'],
  },
  sparkline: {
    description: 'Inline mini chart using block characters for trend data',
    files: ['Sparkline.tsx', 'index.ts'],
  },
  markdown: {
    description: 'Terminal Markdown renderer — headings, lists, code blocks, blockquotes',
    files: ['Markdown.tsx', 'index.ts'],
  },
  'json-viewer': {
    description: 'Interactive JSON explorer with collapsible nodes and syntax coloring',
    files: ['JSONViewer.tsx', 'index.ts'],
  },

  // ── Hooks ─────────────────────────────────────────────────────────────────
  hooks: {
    description: 'Utility hooks — useFocusManager, useKeyBindings, useTerminalSize, useAsync',
    files: ['useFocusManager.ts', 'useKeyBindings.ts', 'useTerminalSize.ts', 'useAsync.ts', 'index.ts'],
  },
};

/** Absolute path to the embedded registry directory for a component. */
export function pkgSrcDir(componentName: string): string {
  return join(registryRoot, componentName);
}

/** All component names, sorted alphabetically. */
export const componentNames = Object.keys(REGISTRY).sort();
