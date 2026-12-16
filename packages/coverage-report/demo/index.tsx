import React from 'react';
import { render } from 'ink';
import { CoverageReport } from '../src/index.js';

render(<CoverageReport entries={[
  { id: 'a', path: 'app.ts', covered: 7, total: 10, target: 80 },
  { id: 'b', path: 'empty.ts', covered: 0, total: 0 }
]} />);
