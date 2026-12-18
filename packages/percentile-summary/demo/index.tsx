import React from 'react';
import { render } from 'ink';
import { PercentileSummary } from '../src/index.js';

render(<PercentileSummary samples={[20, 10, 30, 40, 120]} unit="ms" />);
