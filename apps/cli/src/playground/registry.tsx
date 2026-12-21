import React, { useState } from 'react';
import { Box, Text } from 'ink';
import { Spinner } from '@inkui-cli/spinner';
import { Badge } from '@inkui-cli/badge';
import { ProgressBar } from '@inkui-cli/progress-bar';
import { TextInput } from '@inkui-cli/text-input';
import { Select } from '@inkui-cli/select';
import { MultiSelect } from '@inkui-cli/multi-select';
import { Table } from '@inkui-cli/table';
import { Dialog } from '@inkui-cli/dialog';
import { Toast } from '@inkui-cli/toast';
import { StatusIndicator } from '@inkui-cli/status-indicator';
import { LoadingBar } from '@inkui-cli/loading-bar';
import { Confirm } from '@inkui-cli/confirm';
import { KeyHint } from '@inkui-cli/key-hint';
import { Divider } from '@inkui-cli/divider';
import { Header } from '@inkui-cli/header';
import { Panel } from '@inkui-cli/panel';
import { LogView, type LogEntry } from '@inkui-cli/log-view';
import { MessageList } from '@inkui-cli/message-list';
import { MessageComposer } from '@inkui-cli/message-composer';
import { TestSummary } from '@inkui-cli/test-summary';
import { CoverageReport } from '@inkui-cli/coverage-report';
import { ArtifactList } from '@inkui-cli/artifact-list';
import { DiagnosticList } from '@inkui-cli/diagnostic-list';
import { Toggle } from '@inkui-cli/toggle';
import { NumberStepper } from '@inkui-cli/number-stepper';
import { SegmentedControl } from '@inkui-cli/segmented-control';
import { TagInput } from '@inkui-cli/tag-input';
import { BarChart } from '@inkui-cli/bar-chart';
import { Histogram } from '@inkui-cli/histogram';
import { Heatmap } from '@inkui-cli/heatmap';
import { StageTimeline } from '@inkui-cli/stage-timeline';
import { DurationDiff } from '@inkui-cli/duration-diff';
import { RetryHistory } from '@inkui-cli/retry-history';
import { RolloutStatus } from '@inkui-cli/rollout-status';
import { TrafficSplit } from '@inkui-cli/traffic-split';
import { VersionMatrix } from '@inkui-cli/version-matrix';
import { ErrorBudget } from '@inkui-cli/error-budget';
import { CanaryComparison } from '@inkui-cli/canary-comparison';
import { SampleCoverage } from '@inkui-cli/sample-coverage';
import { ObservationWindow } from '@inkui-cli/observation-window';
import { CapacityReport } from '@inkui-cli/capacity-report';
import { CacheReport } from '@inkui-cli/cache-report';
import { PercentileSummary } from '@inkui-cli/percentile-summary';
import { ReviewSummary } from '@inkui-cli/review-summary';
import { ValidationSummary } from '@inkui-cli/validation-summary';
import { CommandPalette } from '@inkui-cli/command-palette';
import { TaskList, type TaskItem } from '@inkui-cli/task-list';
import { darkTheme } from '@inkui-cli/core';

export interface PropDef {
  name: string;
  type: 'enum' | 'boolean';
  default: string | boolean;
  options?: string[];
  description: string;
}

export interface ComponentDef {
  name: string;
  pkg: string;
  description: string;
  props: PropDef[];
  render: (props: Record<string, string | boolean>) => React.ReactNode;
  code: (props: Record<string, string | boolean>) => string;
}

const buildLogs: LogEntry[] = [
  { id: 1, message: 'Resolving dependencies' },
  { id: 2, level: 'warn', message: 'Using cached assets' },
  { id: 3, message: 'Building bundles' },
  { id: 4, level: 'success', message: 'Build completed' },
];

function TaskListPreview({ showDetails }: { showDetails: boolean }) {
  const [startedAt] = useState(Date.now);
  const tasks: TaskItem[] = [
    { id: 'core', label: 'Core', status: 'success', startedAt: 0, finishedAt: 2000 },
    { id: 'cli', label: 'Installer', status: 'running', startedAt, detail: showDetails ? 'Bundling registry' : undefined },
    { id: 'docs', label: 'Documentation', status: 'pending' },
  ];
  return <TaskList tasks={tasks} />;
}

// ── Helper: format prop for JSX code string ──────────────────
function fmtProp(name: string, val: string | boolean): string {
  if (typeof val === 'boolean') return val ? `  ${name}` : `  ${name}={false}`;
  return `  ${name}="${val}"`;
}

// ── Registry ─────────────────────────────────────────────────
export const registry: ComponentDef[] = [
  // ── Spinner ────────────────────────────────────────────────
  {
    name: 'Spinner',
    pkg: 'spinner',
    description: 'Animated loading indicator',
    props: [
      {
        name: 'label',
        type: 'enum',
        default: 'Loading data...',
        options: ['Loading data...', 'Installing packages...', 'Building project...', 'Deploying...'],
        description: 'Text next to spinner',
      },
      {
        name: 'type',
        type: 'enum',
        default: 'dots',
        options: ['dots', 'line', 'arc', 'bounce'],
        description: 'Animation style',
      },
    ],
    render: (p) => (
      <Spinner label={String(p.label)} type={p.type as any} theme={darkTheme} />
    ),
    code: (p) =>
      `import { Spinner } from './components/ui/spinner';\n\n` +
      `<Spinner\n${fmtProp('label', p.label)}\n${fmtProp('type', p.type)}\n/>`,
  },

  // ── Badge ──────────────────────────────────────────────────
  {
    name: 'Badge',
    pkg: 'badge',
    description: 'Status label with semantic variants',
    props: [
      {
        name: 'variant',
        type: 'enum',
        default: 'success',
        options: ['default', 'success', 'warning', 'error', 'info'],
        description: 'Color variant',
      },
      {
        name: 'children',
        type: 'enum',
        default: 'deployed',
        options: ['deployed', 'failed', 'pending', 'degraded', 'unknown'],
        description: 'Label text',
      },
    ],
    render: (p) => (
      <Box flexDirection="column" gap={1}>
        <Badge variant={p.variant as any} theme={darkTheme}>{String(p.children)}</Badge>
        <Box gap={1}>
          {(['default', 'success', 'warning', 'error', 'info'] as const).map((v) => (
            <Badge key={v} variant={v} theme={darkTheme}>{v}</Badge>
          ))}
        </Box>
      </Box>
    ),
    code: (p) =>
      `import { Badge } from './components/ui/badge';\n\n` +
      `<Badge variant="${p.variant}">${p.children}</Badge>`,
  },

  // ── ProgressBar ────────────────────────────────────────────
  {
    name: 'ProgressBar',
    pkg: 'progress-bar',
    description: 'Fill bar with optional percent',
    props: [
      {
        name: 'value',
        type: 'enum',
        default: '67',
        options: ['0', '25', '50', '67', '100'],
        description: 'Progress 0–100',
      },
      {
        name: 'showPercent',
        type: 'boolean',
        default: true,
        description: 'Show % on the right',
      },
      {
        name: 'label',
        type: 'enum',
        default: 'Downloading',
        options: ['Downloading', 'Installing', 'Building', 'Uploading'],
        description: 'Left-side label',
      },
    ],
    render: (p) => (
      <ProgressBar
        value={Number(p.value)}
        label={String(p.label)}
        showPercent={Boolean(p.showPercent)}
        width={36}
        theme={darkTheme}
      />
    ),
    code: (p) =>
      `import { ProgressBar } from './components/ui/progress-bar';\n\n` +
      `<ProgressBar\n  value={${p.value}}\n${fmtProp('label', p.label)}\n  showPercent={${p.showPercent}}\n/>`,
  },

  // ── TextInput ──────────────────────────────────────────────
  {
    name: 'TextInput',
    pkg: 'text-input',
    description: 'Controlled text input with cursor',
    props: [
      {
        name: 'label',
        type: 'enum',
        default: 'Name',
        options: ['Name', 'Email', 'Username', 'Token'],
        description: 'Left-side label',
      },
      {
        name: 'password',
        type: 'boolean',
        default: false,
        description: 'Mask input as *',
      },
    ],
    render: (p) => (
      <TextInput
        label={String(p.label)}
        value="Kamlesh"
        onChange={() => {}}
        password={Boolean(p.password)}
        focus={false}
        theme={darkTheme}
      />
    ),
    code: (p) =>
      `import { TextInput } from './components/ui/text-input';\n\n` +
      `const [val, setVal] = useState('');\n\n` +
      `<TextInput\n${fmtProp('label', p.label)}\n  value={val}\n  onChange={setVal}\n${fmtProp('password', p.password as boolean)}\n/>`,
  },

  // ── Select ─────────────────────────────────────────────────
  {
    name: 'Select',
    pkg: 'select',
    description: 'Arrow-key single-select menu',
    props: [],
    render: () => (
      <Select
        items={[
          { label: 'React', value: 'react' },
          { label: 'Vue', value: 'vue' },
          { label: 'Svelte', value: 'svelte' },
          { label: 'Angular (disabled)', value: 'angular', disabled: true },
        ]}
        onSelect={() => {}}
        focus={false}
        theme={darkTheme}
      />
    ),
    code: () =>
      `import { Select } from './components/ui/select';\n\n` +
      `<Select\n  items={[\n    { label: 'React', value: 'react' },\n    { label: 'Vue', value: 'vue' },\n    { label: 'Svelte', value: 'svelte' },\n  ]}\n  onSelect={(item) => console.log(item.value)}\n/>`,
  },

  // ── MultiSelect ────────────────────────────────────────────
  {
    name: 'MultiSelect',
    pkg: 'multi-select',
    description: 'Space-toggle checkboxes',
    props: [],
    render: () => (
      <MultiSelect
        items={[
          { label: 'TypeScript', value: 'ts' },
          { label: 'ESLint', value: 'eslint' },
          { label: 'Prettier', value: 'prettier' },
          { label: 'Husky', value: 'husky' },
        ]}
        defaultSelected={['ts']}
        onSubmit={() => {}}
        focus={false}
        theme={darkTheme}
      />
    ),
    code: () =>
      `import { MultiSelect } from './components/ui/multi-select';\n\n` +
      `<MultiSelect\n  items={[\n    { label: 'TypeScript', value: 'ts' },\n    { label: 'ESLint', value: 'eslint' },\n  ]}\n  defaultSelected={['ts']}\n  onSubmit={(selected) => console.log(selected)}\n/>`,
  },

  // ── Table ──────────────────────────────────────────────────
  {
    name: 'Table',
    pkg: 'table',
    description: 'Data table with auto column widths',
    props: [
      {
        name: 'borderStyle',
        type: 'enum',
        default: 'rounded',
        options: ['single', 'double', 'rounded', 'bold', 'ascii'],
        description: 'Border style',
      },
    ],
    render: (p) => (
      <Table
        columns={[
          { key: 'name', header: 'Package', align: 'left' },
          { key: 'version', header: 'Ver', align: 'center' },
          { key: 'size', header: 'Size', align: 'right' },
        ]}
        data={[
          { name: '@inkui/spinner', version: '0.1.0', size: '837B' },
          { name: '@inkui/table', version: '0.1.0', size: '3.9KB' },
          { name: '@inkui/badge', version: '0.1.0', size: '1.2KB' },
        ]}
        borderStyle={p.borderStyle as any}
        theme={darkTheme}
      />
    ),
    code: (p) =>
      `import { Table } from './components/ui/table';\n\n` +
      `<Table\n  columns={columns}\n  data={data}\n${fmtProp('borderStyle', p.borderStyle)}\n/>`,
  },

  // ── Dialog ─────────────────────────────────────────────────
  {
    name: 'Dialog',
    pkg: 'dialog',
    description: 'Modal with keyboard-navigable actions',
    props: [
      {
        name: 'title',
        type: 'enum',
        default: 'Deploy to production?',
        options: ['Deploy to production?', 'Delete file?', 'Confirm action', 'Are you sure?'],
        description: 'Dialog title',
      },
      {
        name: 'borderStyle',
        type: 'enum',
        default: 'rounded',
        options: ['rounded', 'single', 'double', 'bold'],
        description: 'Border style',
      },
    ],
    render: (p) => (
      <Dialog
        isOpen
        title={String(p.title)}
        message="This will affect all users.\nThis action cannot be undone."
        actions={[{ label: 'Cancel', value: 'cancel' }, { label: 'Confirm', value: 'confirm' }]}
        onAction={() => {}}
        borderStyle={p.borderStyle as any}
        focus={false}
        theme={darkTheme}
      />
    ),
    code: (p) =>
      `import { Dialog } from './components/ui/dialog';\n\n` +
      `<Dialog\n  isOpen={open}\n${fmtProp('title', p.title)}\n  message="This will affect all users."\n  actions={[{ label: 'Cancel', value: 'cancel' }, { label: 'Confirm', value: 'confirm' }]}\n  onAction={(a) => handleAction(a.value)}\n  onDismiss={() => setOpen(false)}\n/>`,
  },

  // ── Toast ──────────────────────────────────────────────────
  {
    name: 'Toast',
    pkg: 'toast',
    description: 'Auto-dismissing notification',
    props: [
      {
        name: 'variant',
        type: 'enum',
        default: 'success',
        options: ['success', 'warning', 'error', 'info'],
        description: 'Color and icon',
      },
      {
        name: 'message',
        type: 'enum',
        default: 'Deployed successfully!',
        options: ['Deployed successfully!', 'Connection lost', 'Build complete', 'Warning: deprecated API'],
        description: 'Notification text',
      },
    ],
    render: (p) => (
      <Toast
        message={String(p.message)}
        variant={p.variant as any}
        duration={0}
        theme={darkTheme}
      />
    ),
    code: (p) =>
      `import { useToast, ToastStack } from './components/ui/toast';\n\n` +
      `const { toasts, show, dismiss } = useToast();\nshow('${p.message}', '${p.variant}');\n\n<ToastStack toasts={toasts} onDismiss={dismiss} />`,
  },

  // ── StatusIndicator ────────────────────────────────────────
  {
    name: 'StatusIndicator',
    pkg: 'status-indicator',
    description: 'Animated dot for service health',
    props: [
      {
        name: 'status',
        type: 'enum',
        default: 'online',
        options: ['online', 'loading', 'offline', 'warning', 'error', 'idle'],
        description: 'Current status',
      },
    ],
    render: (p) => (
      <Box flexDirection="column" gap={1}>
        <StatusIndicator status={p.status as any} label="API Gateway" theme={darkTheme} />
        <StatusIndicator status="loading" label="Database syncing" theme={darkTheme} />
        <StatusIndicator status="offline" label="CDN node 3" theme={darkTheme} />
      </Box>
    ),
    code: (p) =>
      `import { StatusIndicator } from './components/ui/status-indicator';\n\n` +
      `<StatusIndicator\n${fmtProp('status', p.status)}\n  label="API Gateway"\n/>`,
  },

  // ── LoadingBar ─────────────────────────────────────────────
  {
    name: 'LoadingBar',
    pkg: 'loading-bar',
    description: 'Slim bar — indeterminate or determinate',
    props: [
      {
        name: 'mode',
        type: 'enum',
        default: 'indeterminate',
        options: ['indeterminate', '25', '50', '75', '100'],
        description: 'indeterminate or value 0-100',
      },
    ],
    render: (p) => {
      const val = p.mode === 'indeterminate' ? undefined : Number(p.mode);
      return <LoadingBar value={val} width={36} theme={darkTheme} />;
    },
    code: (p) =>
      p.mode === 'indeterminate'
        ? `import { LoadingBar } from './components/ui/loading-bar';\n\n<LoadingBar />`
        : `import { LoadingBar } from './components/ui/loading-bar';\n\n<LoadingBar value={${p.mode}} />`,
  },

  // ── Confirm ────────────────────────────────────────────────
  {
    name: 'Confirm',
    pkg: 'confirm',
    description: 'y/N confirmation prompt',
    props: [
      {
        name: 'message',
        type: 'enum',
        default: 'Deploy to production?',
        options: ['Deploy to production?', 'Delete this file?', 'Reset all settings?', 'Continue?'],
        description: 'Question text',
      },
      {
        name: 'defaultValue',
        type: 'boolean',
        default: false,
        description: 'Default Y or N',
      },
    ],
    render: (p) => (
      <Confirm
        message={String(p.message)}
        defaultValue={Boolean(p.defaultValue)}
        onConfirm={() => {}}
        onCancel={() => {}}
        focus={false}
        theme={darkTheme}
      />
    ),
    code: (p) =>
      `import { Confirm } from './components/ui/confirm';\n\n` +
      `<Confirm\n${fmtProp('message', p.message)}\n  defaultValue={${p.defaultValue}}\n  onConfirm={handleConfirm}\n  onCancel={handleCancel}\n/>`,
  },

  // ── KeyHint ────────────────────────────────────────────────
  {
    name: 'KeyHint',
    pkg: 'key-hint',
    description: 'Keyboard shortcut hints row',
    props: [
      {
        name: 'preset',
        type: 'enum',
        default: 'navigate',
        options: ['navigate', 'editor', 'dialog'],
        description: 'Hint preset',
      },
    ],
    render: (p) => {
      const presets: Record<string, { key: string; label: string }[]> = {
        navigate: [{ key: '↑↓', label: 'Navigate' }, { key: 'Enter', label: 'Select' }, { key: 'Esc', label: 'Cancel' }],
        editor: [{ key: 'Ctrl+S', label: 'Save' }, { key: 'Ctrl+Z', label: 'Undo' }, { key: 'Ctrl+C', label: 'Copy' }],
        dialog: [{ key: '← →', label: 'Actions' }, { key: 'Enter', label: 'Confirm' }, { key: 'Esc', label: 'Dismiss' }],
      };
      return <KeyHint keys={presets[String(p.preset)] ?? presets.navigate} theme={darkTheme} />;
    },
    code: (p) => {
      const presets: Record<string, string> = {
        navigate: `[{ key: '↑↓', label: 'Navigate' }, { key: 'Enter', label: 'Select' }, { key: 'Esc', label: 'Cancel' }]`,
        editor: `[{ key: 'Ctrl+S', label: 'Save' }, { key: 'Ctrl+Z', label: 'Undo' }]`,
        dialog: `[{ key: '← →', label: 'Actions' }, { key: 'Enter', label: 'Confirm' }]`,
      };
      return `import { KeyHint } from './components/ui/key-hint';\n\n<KeyHint\n  keys={${presets[String(p.preset)]}}\n/>`;
    },
  },

  // ── Divider ────────────────────────────────────────────────
  {
    name: 'Divider',
    pkg: 'divider',
    description: 'Full-width separator',
    props: [
      {
        name: 'style',
        type: 'enum',
        default: 'single',
        options: ['single', 'double', 'dashed', 'bold'],
        description: 'Line style',
      },
      {
        name: 'title',
        type: 'enum',
        default: 'Configuration',
        options: ['', 'Configuration', 'Settings', 'Output', 'Results'],
        description: 'Optional center title',
      },
    ],
    render: (p) => (
      <Box flexDirection="column" gap={1}>
        <Divider title={String(p.title) || undefined} style={p.style as any} width={36} theme={darkTheme} />
        <Divider style="double" width={36} theme={darkTheme} />
        <Divider style="dashed" width={36} theme={darkTheme} />
      </Box>
    ),
    code: (p) =>
      `import { Divider } from './components/ui/divider';\n\n` +
      (p.title
        ? `<Divider\n${fmtProp('title', p.title)}\n${fmtProp('style', p.style)}\n/>`
        : `<Divider style="${p.style}" />`),
  },

  // ── Header ─────────────────────────────────────────────────
  {
    name: 'Header',
    pkg: 'header',
    description: 'App header bar',
    props: [
      {
        name: 'style',
        type: 'enum',
        default: 'box',
        options: ['box', 'line', 'filled'],
        description: 'Visual style',
      },
      {
        name: 'title',
        type: 'enum',
        default: 'MyApp',
        options: ['MyApp', 'Deploy Tool', 'InkUI', 'Dashboard'],
        description: 'App name',
      },
    ],
    render: (p) => (
      <Header
        title={String(p.title)}
        version="1.0.0"
        subtitle="Terminal component library"
        style={p.style as any}
        theme={darkTheme}
      />
    ),
    code: (p) =>
      `import { Header } from './components/ui/header';\n\n` +
      `<Header\n${fmtProp('title', p.title)}\n  version="1.0.0"\n${fmtProp('style', p.style)}\n/>`,
  },

  // ── Panel ──────────────────────────────────────────────────
  {
    name: 'Panel',
    pkg: 'panel',
    description: 'Bordered box with embedded title',
    props: [
      {
        name: 'borderStyle',
        type: 'enum',
        default: 'rounded',
        options: ['rounded', 'single', 'double', 'bold', 'ascii'],
        description: 'Border style',
      },
      {
        name: 'title',
        type: 'enum',
        default: 'System Info',
        options: ['System Info', 'Status', 'Output', 'Configuration'],
        description: 'Panel title',
      },
    ],
    render: (p) => (
      <Panel title={String(p.title)} borderStyle={p.borderStyle as any} width={38} theme={darkTheme}>
        <Text>OS: Ubuntu 24.04</Text>
        <Text>Node: v22.0.0</Text>
        <Text color="green">Status: running</Text>
      </Panel>
    ),
    code: (p) =>
      `import { Panel } from './components/ui/panel';\n\n` +
      `<Panel\n${fmtProp('title', p.title)}\n${fmtProp('borderStyle', p.borderStyle)}\n>\n  <Text>Content here</Text>\n</Panel>`,
  },
  {
    name: 'LogView',
    pkg: 'log-view',
    description: 'Bounded build logs with severity labels and live tailing',
    props: [
      {
        name: 'defaultFollow',
        type: 'boolean',
        default: true,
        description: 'Start at the newest entry',
      },
    ],
    render: (p) => (
      <LogView entries={buildLogs} height={3} defaultFollow={Boolean(p.defaultFollow)} focus={false} />
    ),
    code: (p) =>
      `import { LogView, type LogEntry } from './components/ui/log-view';\n\n` +
      `const entries: LogEntry[] = [\n` +
      `  { id: 1, message: 'Building bundles' },\n` +
      `  { id: 2, level: 'success', message: 'Build completed' },\n` +
      `];\n\n<LogView entries={entries} height={3} defaultFollow={${p.defaultFollow}} />`,
  },
  {
    name: 'MessageList',
    pkg: 'message-list',
    description: 'Browse streaming chat history',
    props: [],
    render: () => <MessageList messages={[{ id: '1', author: 'Assistant', body: 'Build complete.' }]} focus={false} />,
    code: () => `import { MessageList } from './components/ui/message-list';\n\n<MessageList messages={[{ id: '1', author: 'Assistant', body: 'Build complete.' }]} />`,
  },
  {
    name: 'MessageComposer',
    pkg: 'message-composer',
    description: 'Edit and submit multiline drafts',
    props: [],
    render: () => <MessageComposer value="Draft message" onChange={() => {}} onSubmit={() => {}} focus={false} />,
    code: () => `import { MessageComposer } from './components/ui/message-composer';\n\n<MessageComposer value="Draft message" onChange={() => {}} onSubmit={() => {}} />`,
  },
  {
    name: 'TestSummary',
    pkg: 'test-summary',
    description: 'Summarize test outcomes and list failing cases',
    props: [],
    render: () => <TestSummary results={[{ id: '1', name: 'login', status: 'failed', reason: 'Timeout' }, { id: '2', name: 'logout', status: 'passed' }]} />,
    code: () => `import { TestSummary } from './components/ui/test-summary';\n\n<TestSummary results={[{ id: '1', name: 'login', status: 'failed', reason: 'Timeout' }, { id: '2', name: 'logout', status: 'passed' }]} />`,
  },
  {
    name: 'CoverageReport',
    pkg: 'coverage-report',
    description: 'Compare covered lines against per-file targets',
    props: [],
    render: () => <CoverageReport entries={[{ id: 'a', path: 'app.ts', covered: 7, total: 10, target: 80 }, { id: 'b', path: 'empty.ts', covered: 0, total: 0 }]} />,
    code: () => `import { CoverageReport } from './components/ui/coverage-report';\n\n<CoverageReport entries={[{ id: 'a', path: 'app.ts', covered: 7, total: 10, target: 80 }, { id: 'b', path: 'empty.ts', covered: 0, total: 0 }]} />`,
  },
  {
    name: 'ArtifactList',
    pkg: 'artifact-list',
    description: 'Display build output sizes and budget overruns',
    props: [],
    render: () => <ArtifactList artifacts={[{ id: 'web', path: 'app.js', bytes: 2048, budget: 1024 }, { id: 'css', path: 'style.css', bytes: 512 }]} />,
    code: () => `import { ArtifactList } from './components/ui/artifact-list';\n\n<ArtifactList artifacts={[{ id: 'web', path: 'app.js', bytes: 2048, budget: 1024 }, { id: 'css', path: 'style.css', bytes: 512 }]} />`,
  },
  {
    name: 'DiagnosticList',
    pkg: 'diagnostic-list',
    description: 'Group compiler errors and warnings by source file',
    props: [],
    render: () => <DiagnosticList diagnostics={[{ id: 'a', path: 'api.ts', line: 12, column: 4, severity: 'error', message: 'Missing return' }, { id: 'b', path: 'api.ts', line: 24, severity: 'warning', message: 'Unused import' }]} />,
    code: () => `import { DiagnosticList } from './components/ui/diagnostic-list';\n\n<DiagnosticList diagnostics={[{ id: 'a', path: 'api.ts', line: 12, column: 4, severity: 'error', message: 'Missing return' }, { id: 'b', path: 'api.ts', line: 24, severity: 'warning', message: 'Unused import' }]} />`,
  },
  {
    name: 'Toggle',
    pkg: 'toggle',
    description: 'Switch a setting on or off',
    props: [],
    render: () => <Toggle label="Telemetry" value={false} onChange={() => {}} focus={false} />,
    code: () => "import React, { useState } from 'react';\nimport { render } from 'ink';\nimport { Toggle } from './components/ui/toggle/index.js';\n\nfunction App() {\n  const [value, setValue] = useState<boolean>(false);\n  return <Toggle label=\"Telemetry\" value={value} onChange={setValue} />;\n}\n\nrender(<App />);\n",
  },
  {
    name: 'NumberStepper',
    pkg: 'number-stepper',
    description: 'Adjust a bounded integer with arrow keys',
    props: [],
    render: () => <NumberStepper label="Retries" min={0} max={4} value={3} onChange={() => {}} focus={false} />,
    code: () => "import React, { useState } from 'react';\nimport { render } from 'ink';\nimport { NumberStepper } from './components/ui/number-stepper/index.js';\n\nfunction App() {\n  const [value, setValue] = useState<number>(3);\n  return <NumberStepper label=\"Retries\" min={0} max={4} value={value} onChange={setValue} />;\n}\n\nrender(<App />);\n",
  },
  {
    name: 'SegmentedControl',
    pkg: 'segmented-control',
    description: 'Choose one option in a horizontal row',
    props: [],
    render: () => <SegmentedControl options={['Dev', 'Stage', 'Prod']} value={'Dev'} onChange={() => {}} focus={false} />,
    code: () => "import React, { useState } from 'react';\nimport { render } from 'ink';\nimport { SegmentedControl } from './components/ui/segmented-control/index.js';\n\nfunction App() {\n  const [value, setValue] = useState<string>('Dev');\n  return <SegmentedControl options={['Dev', 'Stage', 'Prod']} value={value} onChange={setValue} />;\n}\n\nrender(<App />);\n",
  },
  {
    name: 'TagInput',
    pkg: 'tag-input',
    description: 'Collect editable tags without a predefined list',
    props: [],
    render: () => <TagInput label="Tags" value={['build']} onChange={() => {}} focus={false} />,
    code: () => "import React, { useState } from 'react';\nimport { render } from 'ink';\nimport { TagInput } from './components/ui/tag-input/index.js';\n\nfunction App() {\n  const [value, setValue] = useState<string[]>(['build']);\n  return <TagInput label=\"Tags\" value={value} onChange={setValue} />;\n}\n\nrender(<App />);\n",
  },
  {
    name: 'BarChart',
    pkg: 'bar-chart',
    description: 'Compare category totals on a common scale',
    props: [],
    render: () => <BarChart items={[{ label: 'Build', value: 4 }, { label: 'Test', value: 2 }]} width={6} />,
    code: () => `import { BarChart } from './components/ui/bar-chart';\n\n<BarChart items={[{ label: 'Build', value: 4 }, { label: 'Test', value: 2 }]} width={6} />`,
  },
  {
    name: 'Histogram',
    pkg: 'histogram',
    description: 'Count samples in threshold buckets',
    props: [],
    render: () => <Histogram samples={[2, 5, 5, 10, 11]} thresholds={[5, 10]} width={6} />,
    code: () => `import { Histogram } from './components/ui/histogram';\n\n<Histogram samples={[2, 5, 5, 10, 11]} thresholds={[5, 10]} width={6} />`,
  },
  {
    name: 'Heatmap',
    pkg: 'heatmap',
    description: 'Compare activity across rows and time slots',
    props: [],
    render: () => <Heatmap rows={[{ label: 'Mon', values: [0, 1, 2, 3, 4] }, { label: 'Tue', values: [4, 0, 2] }]}  />,
    code: () => `import { Heatmap } from './components/ui/heatmap';\n\n<Heatmap rows={[{ label: 'Mon', values: [0, 1, 2, 3, 4] }, { label: 'Tue', values: [4, 0, 2] }]}  />`,
  },
  {
    name: 'StageTimeline',
    pkg: 'stage-timeline',
    description: 'See overlapping build stages on a shared time axis',
    props: [],
    render: () => <StageTimeline stages={[{ label: 'Build', startMs: 0, durationMs: 60 }, { label: 'Test', startMs: 30, durationMs: 60 }]} width={9} />,
    code: () => `import { StageTimeline } from './components/ui/stage-timeline';\n\n<StageTimeline stages={[{ label: 'Build', startMs: 0, durationMs: 60 }, { label: 'Test', startMs: 30, durationMs: 60 }]} width={9} />`,
  },
  {
    name: 'DurationDiff',
    pkg: 'duration-diff',
    description: 'Compare stage times with a previous build',
    props: [],
    render: () => <DurationDiff stages={[{ label: 'Build', beforeMs: 100, afterMs: 120 }, { label: 'Test', beforeMs: 80, afterMs: 60 }]} />,
    code: () => `import { DurationDiff } from './components/ui/duration-diff';\n\n<DurationDiff stages={[{ label: 'Build', beforeMs: 100, afterMs: 120 }, { label: 'Test', beforeMs: 80, afterMs: 60 }]} />`,
  },
  {
    name: 'RetryHistory',
    pkg: 'retry-history',
    description: 'Inspect failed attempts and retry delays',
    props: [],
    render: () => <RetryHistory attempts={[{ status: 'failed', durationMs: 80, detail: 'Timeout' }, { status: 'passed', delayBeforeMs: 100, durationMs: 20 }]} />,
    code: () => `import { RetryHistory } from './components/ui/retry-history';\n\n<RetryHistory attempts={[{ status: 'failed', durationMs: 80, detail: 'Timeout' }, { status: 'passed', delayBeforeMs: 100, durationMs: 20 }]} />`,
  },
  {
    name: 'RolloutStatus',
    pkg: 'rollout-status',
    description: 'Show ready replicas per service and rollout state',
    props: [],
    render: () => <RolloutStatus services={[{ name: 'api', ready: 2, desired: 3 }, { name: 'worker', ready: 1, desired: 1 }]} />,
    code: () => `import { RolloutStatus } from './components/ui/rollout-status';\n\n<RolloutStatus services={[{ name: 'api', ready: 2, desired: 3 }, { name: 'worker', ready: 1, desired: 1 }]} />`,
  },
  {
    name: 'TrafficSplit',
    pkg: 'traffic-split',
    description: 'Compare configured traffic allocation by target',
    props: [],
    render: () => <TrafficSplit targets={[{ name: 'stable', weight: 90 }, { name: 'canary', weight: 10 }]} />,
    code: () => `import { TrafficSplit } from './components/ui/traffic-split';\n\n<TrafficSplit targets={[{ name: 'stable', weight: 90 }, { name: 'canary', weight: 10 }]} />`,
  },
  {
    name: 'VersionMatrix',
    pkg: 'version-matrix',
    description: 'Compare deployed and desired versions across environments',
    props: [],
    render: () => <VersionMatrix environments={[{ name: 'staging', deployed: '2.1.0', desired: '2.1.0' }, { name: 'prod', deployed: '2.0.0', desired: '2.1.0' }]} />,
    code: () => `import { VersionMatrix } from './components/ui/version-matrix';\n\n<VersionMatrix environments={[{ name: 'staging', deployed: '2.1.0', desired: '2.1.0' }, { name: 'prod', deployed: '2.0.0', desired: '2.1.0' }]} />`,
  },
  {
    name: 'ErrorBudget',
    pkg: 'error-budget',
    description: 'Show remaining permitted failures for an observation window',
    props: [],
    render: () => <ErrorBudget failures={3} allowance={10} />,
    code: () => `import { ErrorBudget } from './components/ui/error-budget';\n\n<ErrorBudget failures={3} allowance={10} />`,
  },
  {
    name: 'CanaryComparison',
    pkg: 'canary-comparison',
    description: 'Compare error rates for stable and canary requests',
    props: [],
    render: () => <CanaryComparison stable={{ requests: 1000, errors: 10 }} canary={{ requests: 200, errors: 2 }} />,
    code: () => `import { CanaryComparison } from './components/ui/canary-comparison';\n\n<CanaryComparison stable={{ requests: 1000, errors: 10 }} canary={{ requests: 200, errors: 2 }} />`,
  },
  {
    name: 'SampleCoverage',
    pkg: 'sample-coverage',
    description: 'Show which deployment regions have enough observations',
    props: [],
    render: () => <SampleCoverage regions={[{ name: 'east', observed: 150, minimum: 100 }, { name: 'west', observed: 30, minimum: 100 }]} />,
    code: () => `import { SampleCoverage } from './components/ui/sample-coverage';\n\n<SampleCoverage regions={[{ name: 'east', observed: 150, minimum: 100 }, { name: 'west', observed: 30, minimum: 100 }]} />`,
  },
  {
    name: 'ObservationWindow',
    pkg: 'observation-window',
    description: 'Show time remaining before a rollout can be reviewed',
    props: [],
    render: () => <ObservationWindow startedAtMs={1000} nowMs={3500} requiredMs={5000} />,
    code: () => `import { ObservationWindow } from './components/ui/observation-window';\n\n<ObservationWindow startedAtMs={1000} nowMs={3500} requiredMs={5000} />`,
  },
  {
    name: 'CapacityReport',
    pkg: 'capacity-report',
    description: 'Show deployment headroom against per-resource limits',
    props: [],
    render: () => <CapacityReport resources={[{ name: 'CPU', used: 6, limit: 8, unit: ' cores' }, { name: 'Memory', used: 17, limit: 16, unit: ' GiB' }]} />,
    code: () => `import { CapacityReport } from './components/ui/capacity-report';\n\n<CapacityReport resources={[{ name: 'CPU', used: 6, limit: 8, unit: ' cores' }, { name: 'Memory', used: 17, limit: 16, unit: ' GiB' }]} />`,
  },
  {
    name: 'CacheReport',
    pkg: 'cache-report',
    description: 'Track build cache hits and misses by stage',
    props: [],
    render: () => <CacheReport entries={[{ label: 'Build', status: 'hit' }, { label: 'Test', status: 'miss' }, { label: 'Deploy', status: 'bypass' }]} />,
    code: () => `import { CacheReport } from './components/ui/cache-report';\n\n<CacheReport entries={[{ label: 'Build', status: 'hit' }, { label: 'Test', status: 'miss' }, { label: 'Deploy', status: 'bypass' }]} />`,
  },
  {
    name: 'PercentileSummary',
    pkg: 'percentile-summary',
    description: 'Report median and tail latency from raw samples',
    props: [],
    render: () => <PercentileSummary samples={[20, 10, 30, 40, 120]} unit="ms" />,
    code: () => `import { PercentileSummary } from './components/ui/percentile-summary';\n\n<PercentileSummary samples={[20, 10, 30, 40, 120]} unit="ms" />`,
  },
  {
    name: 'ReviewSummary',
    pkg: 'review-summary',
    description: 'Review configuration before confirming',
    props: [],
    render: () => <ReviewSummary fields={[{ id: 'region', label: 'Region', value: 'eu-west' }]} />,
    code: () => `import { ReviewSummary } from './components/ui/review-summary';\n\n<ReviewSummary fields={[{ id: 'region', label: 'Region', value: 'eu-west' }]} />`,
  },
  {
    name: 'ValidationSummary',
    pkg: 'validation-summary',
    description: 'Show field errors and correction hints',
    props: [],
    render: () => <ValidationSummary issues={[{ id: 'port', field: 'Port', message: 'Enter a number from 1 to 65535.' }]} />,
    code: () => `import { ValidationSummary } from './components/ui/validation-summary';\n\n<ValidationSummary issues={[{ id: 'port', field: 'Port', message: 'Enter a number from 1 to 65535.' }]} />`,
  },
  {
    name: 'CommandPalette',
    pkg: 'command-palette',
    description: 'Search terminal actions by label or keyword',
    props: [],
    render: () => <CommandPalette commands={[{ id: 'logs', label: 'Open logs' }]} focus={false} onSelect={() => {}} onCancel={() => {}} />,
    code: () => `import { CommandPalette } from './components/ui/command-palette';\n\n<CommandPalette commands={[{ id: 'logs', label: 'Open logs' }]} onSelect={command => console.log(command.id)} onCancel={() => {}} />`,
  },
  {
    name: 'TaskList',
    pkg: 'task-list',
    description: 'Parallel package builds with live elapsed time',
    props: [{
      name: 'showDetails',
      type: 'boolean',
      default: true,
      description: 'Show a detail below the active job',
    }],
    render: ({ showDetails }) => <TaskListPreview showDetails={Boolean(showDetails)} />,
    code: ({ showDetails }) =>
      `import { TaskList } from './components/ui/task-list';\n\n` +
      `const startedAt = Date.now();\n\n` +
      `<TaskList tasks={[\n` +
      `  { id: 'core', label: 'Core', status: 'success', startedAt: 0, finishedAt: 2000 },\n` +
      `  { id: 'cli', label: 'Installer', status: 'running', startedAt${showDetails ? ", detail: 'Bundling registry'" : ''} },\n` +
      `  { id: 'docs', label: 'Documentation', status: 'pending' },\n]} />`,
  },
];

export const registryMap = Object.fromEntries(registry.map((c) => [c.name, c]));
