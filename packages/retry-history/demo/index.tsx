import React from 'react';
import { render } from 'ink';
import { RetryHistory } from '../src/index.js';

render(<RetryHistory attempts={[{ status: 'failed', durationMs: 80, detail: 'Timeout' }, { status: 'passed', delayBeforeMs: 100, durationMs: 20 }]} />);
