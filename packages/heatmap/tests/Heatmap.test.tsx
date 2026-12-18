import React from 'react';
import { stripVTControlCharacters } from 'node:util';
import { cleanup, render } from 'ink-testing-library';
import { afterEach, expect, test } from 'vitest';
import { Heatmap } from '../src/index.js';

afterEach(cleanup);

test('Compare activity across rows and time slots', () => {
  const view = render(<Heatmap rows={[{ label: 'Mon', values: [0, 1, 2, 3, 4] }, { label: 'Tue', values: [4, 0, 2] }]} />);
  const frame = stripVTControlCharacters(view.lastFrame() ?? '');
  expect(frame).toContain('.░▒▓█ Mon');
  expect(frame).toContain('█.▒ Tue');
});

test('handles invalid values and clearing the dataset', () => {
  const view = render(<Heatmap rows={[{ label: 'Quiet', values: [0, NaN] }]}  />);
  expect(view.lastFrame()).toContain('.? Quiet');
  view.rerender(<Heatmap rows={[]}  />);
  expect(view.lastFrame()).toContain('No data');
});
