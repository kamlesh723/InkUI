import React from 'react';
import { stripVTControlCharacters } from 'node:util';
import { cleanup, render } from 'ink-testing-library';
import { afterEach, expect, test } from 'vitest';
import { ArtifactList } from '../src/index.js';

afterEach(cleanup);

test('Display build output sizes and budget overruns', () => {
  const view = render(<ArtifactList artifacts={[
    { id: 'web', path: 'app.js', bytes: 2048, budget: 1024 },
    { id: 'css', path: 'style.css', bytes: 512 }
  ]} />);
  const frame = stripVTControlCharacters(view.lastFrame() ?? '');
  expect(frame).toContain('app.js');
  expect(frame).toContain('2.0 KiB');
  expect(frame).toContain('1.0 KiB over');
  expect(frame).toContain('2.5 KiB');
  view.rerender(<ArtifactList artifacts={[]} />);
  expect(view.lastFrame()).toContain('No artifacts');
});
