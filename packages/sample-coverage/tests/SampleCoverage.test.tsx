import React from 'react';
import { cleanup, render } from 'ink-testing-library';
import { afterEach, expect, test } from 'vitest';
import { SampleCoverage } from '../src/index.js';

afterEach(cleanup);

test('Show which deployment regions have enough observations', () => {
  const view = render(<SampleCoverage regions={[{ name: 'east', observed: 150, minimum: 100 }, { name: 'west', observed: 30, minimum: 100 }]} />);
  expect(view.lastFrame()).toBe(`east 150/100 · enough samples
west 30/100 · need 70`);
  view.rerender(<SampleCoverage regions={[{ name: 'east', observed: 150, minimum: 100 }, { name: 'west', observed: -1, minimum: 100 }]} />);
  expect(view.lastFrame()).toBe(`east 150/100 · enough samples
west ? · sample count unavailable`);
});
