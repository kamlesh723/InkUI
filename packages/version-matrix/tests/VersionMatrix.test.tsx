import React from 'react';
import { cleanup, render } from 'ink-testing-library';
import { afterEach, expect, test } from 'vitest';
import { VersionMatrix } from '../src/index.js';

afterEach(cleanup);

test('Compare deployed and desired versions across environments', () => {
  expect(render(<VersionMatrix environments={[{ name: 'staging', deployed: '2.1.0', desired: '2.1.0' }, { name: 'prod', deployed: '2.0.0', desired: '2.1.0' }]} />).lastFrame()).toBe(`staging 2.1.0 · current
prod 2.0.0 → 2.1.0 · differs`);
});

test('handles boundary data and empty input', () => {
  const view = render(<VersionMatrix environments={[{ name: 'prod', desired: 'sha-abc' }]} />);
  expect(view.lastFrame()).toBe(`prod ? → sha-abc · unknown`);
  view.rerender(<VersionMatrix environments={[]} />);
  expect(view.lastFrame()).toBe('No environments');
});
