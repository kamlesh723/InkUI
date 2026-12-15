import React from 'react';
import { stripVTControlCharacters } from 'node:util';
import { cleanup, render } from 'ink-testing-library';
import { afterEach, describe, expect, test, vi } from 'vitest';
import { TaskList, type TaskItem } from '../src/index.js';

function plain(frame: string | undefined): string {
  return stripVTControlCharacters(frame ?? '');
}

afterEach(() => {
  cleanup();
  vi.useRealTimers();
});

describe('TaskList', () => {
  test('shows each status, elapsed time, and optional detail in input order', () => {
    const tasks: TaskItem[] = [
      { id: 'core', label: 'Core', status: 'success', startedAt: 0, finishedAt: 3659000 },
      { id: 'cli', label: 'Installer', status: 'error', startedAt: 1000, finishedAt: 4000, detail: 'Missing build output' },
      { id: 'docs', label: 'Documentation', status: 'pending' },
      { id: 'smoke', label: 'Smoke test', status: 'skipped' },
    ];
    const frame = plain(render(<TaskList tasks={tasks} />).lastFrame());
    expect(frame).toMatch(/Succeeded\s+Core\s+1:00:59\nFailed\s+Installer\s+00:03\n\s+Missing build output\nPending\s+Documentation\s+—\nSkipped\s+Smoke test\s+—/);
  });

  test('updates two running jobs independently and keeps finished durations fixed', async () => {
    vi.useFakeTimers({ toFake: ['Date'] });
    vi.setSystemTime(100_000);
    const tasks: TaskItem[] = [
      { id: 'lint', label: 'Lint', status: 'success', startedAt: 90_000, finishedAt: 95_000 },
      { id: 'core', label: 'Core', status: 'running', startedAt: 96_000 },
      { id: 'cli', label: 'Installer', status: 'running', startedAt: 99_000 },
    ];
    const { lastFrame, rerender } = render(<TaskList tasks={tasks} />);
    expect(plain(lastFrame())).toMatch(/Running\s+Core\s+00:04\nRunning\s+Installer\s+00:01/);

    vi.setSystemTime(103_000);
    await vi.waitFor(() => {
      expect(plain(lastFrame())).toMatch(/Succeeded\s+Lint\s+00:05\nRunning\s+Core\s+00:07\nRunning\s+Installer\s+00:04/);
    }, { timeout: 2500 });

    rerender(<TaskList tasks={[
      tasks[0],
      { ...tasks[1], status: 'success', finishedAt: 103_000 },
      tasks[2],
    ]} />);
    vi.setSystemTime(105_000);
    await vi.waitFor(() => {
      expect(plain(lastFrame())).toMatch(/Succeeded\s+Core\s+00:07\nRunning\s+Installer\s+00:06/);
    }, { timeout: 2500 });
  });

  test('handles missing timestamps, nonfinite values, and future start times', () => {
    const { lastFrame } = render(<TaskList tasks={[
      { id: 'untimed', label: 'Untimed', status: 'running' },
      { id: 'unfinished', label: 'Unknown end', status: 'success', startedAt: 0 },
      { id: 'invalid', label: 'Invalid time', status: 'error', startedAt: Number.NaN, finishedAt: 1 },
      { id: 'future', label: 'Clock skew', status: 'running', startedAt: Date.now() + 60_000 },
    ]} />);
    const frame = plain(lastFrame());
    expect(frame).toMatch(/Running\s+Untimed\s+—/);
    expect(frame).toMatch(/Succeeded\s+Unknown end\s+—/);
    expect(frame).toMatch(/Failed\s+Invalid time\s+—/);
    expect(frame).toMatch(/Running\s+Clock skew\s+00:00/);
  });

  test('flattens detail text and removes supplied terminal escape sequences', () => {
    const { lastFrame } = render(<TaskList tasks={[
      { id: 'cli', label: 'Build\tinstaller', status: 'error', detail: '\x1b[35mUnable to bundle\x1b[0m\nRetry the build' },
    ]} />);
    expect(plain(lastFrame())).toMatch(/Failed\s+Build installer\s+—\n\s+Unable to bundle Retry the build$/);
    expect(lastFrame()).not.toContain('\x1b[35m');
  });

  test('renders an empty state', () => {
    expect(plain(render(<TaskList tasks={[]} />).lastFrame())).toBe('No tasks yet.');
  });
});
