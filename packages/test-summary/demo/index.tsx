import React from 'react';
import { render } from 'ink';
import { TestSummary } from '../src/index.js';

render(<TestSummary results={[
  { id: '1', name: 'login', status: 'failed', reason: 'Timeout' },
  { id: '2', name: 'logout', status: 'passed' }
]} />);
