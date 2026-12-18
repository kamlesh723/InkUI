import React from 'react';
import { render } from 'ink';
import { Histogram } from '../src/index.js';

render(<Histogram samples={[2, 5, 5, 10, 11]} thresholds={[5, 10]} width={6} />);
