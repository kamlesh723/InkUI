import React from 'react';
import { stripVTControlCharacters } from 'node:util';
import { cleanup, render } from 'ink-testing-library';
import { afterEach, describe, expect, test, vi } from 'vitest';
import { LogView, type LogEntry } from '../src/index.js';

const entries: LogEntry[] = Array.from({ length: 6 }, (_, index) => ({
  id: index + 1,
  message: `build step ${index + 1}`,
}));

afterEach(cleanup);

describe('LogView', () => {
  test('starts at the tail, limits history, and follows new entries', async () => {
    const { lastFrame, rerender } = render(<LogView entries={entries} height={2} maxEntries={3} focus={false} />);
    expect(lastFrame()).toContain('2–3 / 3');
    expect(lastFrame()).toContain('build step 5');
    expect(lastFrame()).not.toContain('build step 4');

    const next = [...entries, { id: 7, message: 'build finished', level: 'success' } as const];
    rerender(<LogView entries={next} height={2} maxEntries={3} focus={false} />);
    await vi.waitFor(() => expect(stripVTControlCharacters(lastFrame() ?? '')).toContain('SUCCESS build finished'));
    expect(lastFrame()).not.toContain('build step 5');
    expect(lastFrame()).toContain('Following');
  });

  test('anchors a paused viewport through appends and clamps to the oldest retained entry after eviction', async () => {
    const tree = (logs: readonly LogEntry[]) => <LogView entries={logs} height={2} maxEntries={4} />;
    const { lastFrame, stdin, rerender } = render(tree(entries));
    await vi.waitFor(() => expect(stdin.listenerCount('readable')).toBeGreaterThan(0));
    stdin.write(' ');
    await vi.waitFor(() => expect(lastFrame()).toContain('Paused'));

    const next = [...entries, { id: 7, message: 'build step 7' }];
    rerender(tree(next));
    await vi.waitFor(() => expect(lastFrame()).toContain('2–3 / 4'));
    expect(lastFrame()).toContain('build step 5');
    expect(lastFrame()).not.toContain('build step 7');

    const rotated = [...next, ...[8, 9, 10].map(id => ({ id, message: `build step ${id}` }))];
    rerender(tree(rotated));
    await vi.waitFor(() => expect(lastFrame()).toContain('1–2 / 4'));
    expect(lastFrame()).toContain('build step 7');
    expect(lastFrame()).not.toContain('build step 10');

    stdin.write('\x1b[F');
    await vi.waitFor(() => expect(lastFrame()).toContain('Following'));
    expect(lastFrame()).toContain('build step 10');
  });

  test('supports arrow and page navigation and jumps within the retained history', async () => {
    const { lastFrame, stdin } = render(<LogView entries={entries} height={1} maxEntries={3} />);
    await vi.waitFor(() => expect(stdin.listenerCount('readable')).toBeGreaterThan(0));
    stdin.write('\x1b[A');
    await vi.waitFor(() => expect(lastFrame()).toContain('build step 5'));
    stdin.write('g');
    await vi.waitFor(() => expect(lastFrame()).toContain('build step 4'));
    stdin.write('\x1b[6~');
    await vi.waitFor(() => expect(lastFrame()).toContain('build step 5'));
    stdin.write('\x1b[B');
    await vi.waitFor(() => expect(lastFrame()).toContain('build step 6'));
    expect(lastFrame()).toContain('Paused');
  });

  test('renders level labels and normalizes terminal escapes, newlines and tabs to one row', () => {
    const { lastFrame } = render(<LogView entries={[
      { id: 'warn', level: 'warn', message: '\x1b[35mretry\x1b[0m\nnext\tstep' },
      { id: 'error', level: 'error', message: 'no result' },
    ]} focus={false} />);
    const frame = stripVTControlCharacters(lastFrame() ?? '');
    expect(frame).toMatch(/WARN\s+retry next step/);
    expect(frame).toMatch(/ERROR\s+no result/);
    expect(lastFrame()).not.toContain('\x1b[35m');
    expect(frame.split('\n')).toHaveLength(3);
  });

  test('displays an empty state and supports starting paused without grabbing focus', async () => {
    const { lastFrame, stdin, rerender } = render(<LogView entries={[]} defaultFollow={false} focus={false} />);
    expect(lastFrame()).toContain('No log entries yet.');
    rerender(<LogView entries={entries} height={2} defaultFollow={false} focus={false} />);
    stdin.write('G');
    await vi.waitFor(() => expect(lastFrame()).toContain('build step 1'));
    expect(lastFrame()).toContain('Paused');
    expect(lastFrame()).not.toContain('build step 6');
  });
});
