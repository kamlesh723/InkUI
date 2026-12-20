import React from 'react';
import { render } from 'ink';
import { DurationDiff } from '../src/index.js';

render(<DurationDiff stages={[{ label: 'Build', beforeMs: 100, afterMs: 120 }, { label: 'Test', beforeMs: 80, afterMs: 60 }]} />);
