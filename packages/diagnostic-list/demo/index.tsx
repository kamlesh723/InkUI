import React from 'react';
import { render } from 'ink';
import { DiagnosticList } from '../src/index.js';

render(<DiagnosticList diagnostics={[
  { id: 'a', path: 'api.ts', line: 12, column: 4, severity: 'error', message: 'Missing return' },
  { id: 'b', path: 'api.ts', line: 24, severity: 'warning', message: 'Unused import' }
]} />);
