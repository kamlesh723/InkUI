'use client';

import { useState } from 'react';
import styles from './TerminalExamples.module.css';

const samples = {
  histogram: [
    '≤ 5  3 ██████\n> 5 and ≤ 10  1 ██\n> 10  1 ██',
    '≤ 5  1 ██\n> 5 and ≤ 10  2 ████\n> 10  3 ██████',
  ],
  'bar-chart': ['██████ Build 4\n███    Test 2', '██     Build 2\n██████ Test 6'],
  heatmap: ['.░▒▓█ Mon\n█.▒   Tue\n0 . ░ ▒ ▓ █ 4', '█▓▒░. Mon\n░▒▓██ Tue\n0 . ░ ▒ ▓ █ 8'],
  'stage-timeline': ['Build ██████··· 60ms\nTest ···██████ 60ms\nElapsed 90ms', 'Build ██████··· 60ms\nTest ······███ 30ms\nElapsed 90ms'],
  'duration-diff': ['Build 120ms (+20ms, +20.0%)\nTest 60ms (-20ms, -25.0%)', 'Build 100ms (unchanged)\nTest 40ms (+40ms, no baseline)'],
  'retry-history': ['#1 failed 80ms — Timeout\n#2 passed 20ms (+100ms wait)\nWork 100ms · Wait 100ms', '#1 passed 20ms\nWork 20ms · Wait 0ms'],
  'rollout-status': ['api 2/3 ready · updating\nworker 1/1 ready · ready', 'api 3/3 ready · ready\nworker 1/1 ready · ready'],
  'traffic-split': ['stable 90.0%\ncanary 10.0%', 'stable 50.0%\ncanary 50.0%'],
  'version-matrix': ['staging 2.1.0 · current\nprod 2.0.0 → 2.1.0 · differs', 'staging 2.1.0 · current\nprod 2.1.0 · current'],
  'error-budget': ['Failures 3/10 · 7 remaining', 'Failures 12/10 · 2 over'],
  'canary-comparison': ['Stable 1.00% (10/1000)\nCanary 1.00% (2/200)\nDifference 0.00 pp', 'Stable 1.00% (10/1000)\nCanary N/A\nDifference N/A'],
  'sample-coverage': ['east 150/100 · enough samples\nwest 30/100 · need 70', 'east 150/100 · enough samples\nwest ? · sample count unavailable'],
  'observation-window': ['Observed 2500ms · 2500ms remaining', 'Observed 5000ms · complete'],
  'capacity-report': ['CPU 6/8 cores · 2 cores free\nMemory 17/16 GiB · 1 GiB over', 'CPU 8/8 cores · at limit\nMemory 12/16 GiB · 4 GiB free'],
  'cache-report': ['Build hit\nTest miss\nDeploy bypass\nHit rate 1/2 (50.0%)', 'Build hit\nTest hit\nDeploy bypass\nHit rate 2/2 (100.0%)'],
  'percentile-summary': [
    'Samples 5\np50 30ms\np90 120ms\np95 120ms\np99 120ms',
    'Samples 5\np50 12ms\np90 32ms\np95 32ms\np99 32ms',
  ],
  'artifact-list': ['app.js  2.0 KiB · 1.0 KiB over\nstyle.css  512 B\nTotal 2.5 KiB', 'app.js  950 B\nstyle.css  512 B\nTotal 1.4 KiB'],
  'coverage-report': ['app.ts  70.0% below 80%\nempty.ts  N/A', 'app.ts  90.0% meets 80%\nempty.ts  N/A'],
  'diagnostic-list': ['api.ts\n12:4 error  Missing return\n24 warning  Unused import', 'No diagnostics'],
  'test-summary': ['1 passed · 1 failed · 0 skipped\nlogin — Timeout', '2 passed · 0 failed · 0 skipped'],
  'review-summary': ['Review settings\nRegion: eu-west\nToken: [hidden]', 'Review settings\nRegion: us-east\nRetries: 3\nToken: [hidden]'],
  'validation-summary': ['1 validation error\nPort: Enter a number from 1 to 65535.', '2 validation errors\nPort: Invalid number\n  Try 443\nName: Required'],
};

function SampleOutput({ id }: { id: keyof typeof samples }) {
  const [index, setIndex] = useState(0);
  return <div className={styles.terminal}>
    <div aria-live="polite" className={styles.output}>
      {samples[id][index].split(/([█▓▒░]+|\b(?:failed|error|over|below|warning)\b)/g).map((part, i) =>
        <span key={i} style={{ color: /^[█▓▒░]/.test(part) ? '#22d3ee' : /^(failed|error|over|below|warning)$/.test(part) ? '#fbbf24' : undefined }}>{part}</span>
      )}
    </div>
    <button onClick={() => setIndex(1 - index)}>{index ? 'Original example' : 'Try another sample'}</button>
  </div>;
}

function TogglePreview() {
  const [on, setOn] = useState(false);
  return <div className={styles.terminal}>
    <button role="switch" aria-checked={on} onClick={() => setOn(!on)}>Telemetry {on ? '[x] On' : '[ ] Off'}</button>
    <small>Space or Enter to toggle</small>
  </div>;
}

function NumberPreview() {
  const [value, setValue] = useState(3);
  function adjust(delta: number) {
    setValue(current => Math.max(0, Math.min(4, current + delta)));
  }
  return <div className={styles.terminal} onKeyDown={event => {
    if (event.key === 'ArrowUp' || event.key === 'ArrowDown') {
      event.preventDefault();
      adjust(event.key === 'ArrowUp' ? 1 : -1);
    }
  }}>
    <div aria-live="polite">Retries {value} (0–4)</div>
    <div className={styles.row}>
      <button aria-label="Decrease retries" disabled={!value} onClick={() => adjust(-1)}>−</button>
      <button aria-label="Increase retries" disabled={value === 4} onClick={() => adjust(1)}>+</button>
      <small>↑ ↓ adjust</small>
    </div>
  </div>;
}

function SegmentPreview() {
  const [index, setIndex] = useState(0);
  const options = ['Dev', 'Stage', 'Prod'];
  return <div className={styles.terminal}>
    <div className={styles.row} onKeyDown={event => {
      if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
      event.preventDefault();
      const next = (index + (event.key === 'ArrowRight' ? 1 : 2)) % options.length;
      setIndex(next);
      event.currentTarget.querySelectorAll('button')[next].focus();
    }}>
      {options.map((option, i) => <button key={option} aria-pressed={index === i} onClick={() => setIndex(i)}>
        {index === i ? '[' + option + ']' : option}
      </button>)}
    </div>
    <small>← → choose environment</small>
  </div>;
}

function TagsPreview() {
  const [tags, setTags] = useState(['build']);
  const [draft, setDraft] = useState('');
  function commit() {
    const tag = draft.trim();
    if (tag && !tags.includes(tag)) setTags([...tags, tag]);
    setDraft('');
  }
  return <div className={styles.terminal}>
    <div className={styles.row}>Tags {tags.map(tag =>
      <button key={tag} aria-label={'Remove ' + tag} onClick={() => setTags(tags.filter(t => t !== tag))}>[{tag}] ×</button>)}
    </div>
    <div className={styles.row}>
      <input aria-label="New tag" placeholder="Type a tag" value={draft} onChange={e => setDraft(e.target.value)} onKeyDown={e => {
        if (e.key === 'Enter' || e.key === ',') { e.preventDefault(); commit(); }
        if (e.key === 'Backspace' && !draft) setTags(tags.slice(0, -1));
        if (e.key === 'Escape') setDraft('');
      }} />
      <button onClick={commit}>Add</button>
    </div>
  </div>;
}

function ComposerPreview() {
  const [draft, setDraft] = useState('');
  const [sent, setSent] = useState('');
  function submit() {
    if (!draft.trim()) return;
    setSent(draft);
    setDraft('');
  }
  return <div className={styles.terminal}>
    {sent && <div className={styles.output} aria-live="polite">{sent}</div>}
    <textarea aria-label="Message" rows={2} value={draft} placeholder="Write a message" onChange={e => setDraft(e.target.value)}
      onKeyDown={e => { if (e.ctrlKey && e.key === 's') { e.preventDefault(); submit(); } }} />
    <div className={styles.row}><button disabled={!draft.trim()} onClick={submit}>Send</button><small>Enter newline · Ctrl+S send</small></div>
  </div>;
}

function MessagesPreview() {
  const messages = ['Can you check the build?', 'Tests passed.', 'And the docs?', 'Build complete.'];
  const [end, setEnd] = useState(messages.length);
  const move = (delta: number) => setEnd(n => Math.max(2, Math.min(messages.length, n + delta)));
  return <div className={styles.terminal} onKeyDown={e => {
    if (!['ArrowUp', 'ArrowDown', 'End'].includes(e.key)) return;
    e.preventDefault();
    move(e.key === 'ArrowUp' ? -1 : e.key === 'End' ? messages.length : 1);
  }}>
    <div aria-live="polite">{messages.slice(end - 2, end).map((message, i) =>
      <div key={message}><b>{(end + i) % 2 ? 'Assistant' : 'User'}</b><br />{message}</div>)}</div>
    <div className={styles.row}>
      <button disabled={end === 2} onClick={() => move(-1)}>↑ Older</button>
      <button disabled={end === messages.length} onClick={() => move(1)}>↓ Newer</button>
      <button onClick={() => setEnd(messages.length)}>Latest</button>
    </div>
  </div>;
}

function PalettePreview() {
  const [query, setQuery] = useState('');
  const [cursor, setCursor] = useState(0);
  const [result, setResult] = useState('');
  const actions = ['Open build logs', 'Change theme', 'Retry failed jobs'];
  const matches = actions.filter(action => {
    let remaining = query.toLowerCase();
    const text = action === actions[0] ? action + ' output' : action;
    for (const char of text.toLowerCase()) if (remaining.startsWith(char)) remaining = remaining.slice(1);
    return !remaining;
  });
  const enabled = matches.filter(action => action !== actions[2]);
  return <div className={styles.terminal}>
    {result ? <><span>{result}</span><button onClick={() => { setQuery(''); setCursor(0); setResult(''); }}>Reopen</button></> :
      <>
        <input aria-label="Search actions" placeholder="Search actions" value={query}
          onChange={e => { setQuery(e.target.value); setCursor(0); }}
          onKeyDown={e => {
            if (e.key === 'Escape') setResult('Closed');
            if (e.key === 'Enter' && enabled[cursor]) setResult(enabled[cursor]);
            if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
              e.preventDefault();
              setCursor(Math.max(0, Math.min(enabled.length - 1, cursor + (e.key === 'ArrowDown' ? 1 : -1))));
            }
          }} />
        {!matches.length && <span>No matching commands</span>}
        {matches.map(action => <button key={action} disabled={action === actions[2]} onClick={() => setResult(action)}>
          {action === enabled[cursor] ? '❯ ' : ''}{action}{action === actions[2] && ' (disabled)'}
        </button>)}
      </>}
  </div>;
}

export const terminalExamples = {
  'histogram': () => <SampleOutput id="histogram" />,
  'bar-chart': () => <SampleOutput id="bar-chart" />,
  'heatmap': () => <SampleOutput id="heatmap" />,
  'stage-timeline': () => <SampleOutput id="stage-timeline" />,
  'duration-diff': () => <SampleOutput id="duration-diff" />,
  'retry-history': () => <SampleOutput id="retry-history" />,
  'rollout-status': () => <SampleOutput id="rollout-status" />,
  'traffic-split': () => <SampleOutput id="traffic-split" />,
  'version-matrix': () => <SampleOutput id="version-matrix" />,
  'error-budget': () => <SampleOutput id="error-budget" />,
  'canary-comparison': () => <SampleOutput id="canary-comparison" />,
  'sample-coverage': () => <SampleOutput id="sample-coverage" />,
  'observation-window': () => <SampleOutput id="observation-window" />,
  'capacity-report': () => <SampleOutput id="capacity-report" />,
  'cache-report': () => <SampleOutput id="cache-report" />,
  'percentile-summary': () => <SampleOutput id="percentile-summary" />,
  'artifact-list': () => <SampleOutput id="artifact-list" />,
  'coverage-report': () => <SampleOutput id="coverage-report" />,
  'diagnostic-list': () => <SampleOutput id="diagnostic-list" />,
  'test-summary': () => <SampleOutput id="test-summary" />,
  'review-summary': () => <SampleOutput id="review-summary" />,
  'validation-summary': () => <SampleOutput id="validation-summary" />,
  'command-palette': PalettePreview,
  'message-list': MessagesPreview,
  'message-composer': ComposerPreview,
  'tag-input': TagsPreview,
  'number-stepper': NumberPreview,
  'segmented-control': SegmentPreview,
  toggle: TogglePreview,
};
