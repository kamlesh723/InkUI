import React from 'react';
import { render } from 'ink';
import { Heatmap } from '../src/index.js';

render(<Heatmap rows={[{ label: 'Mon', values: [0, 1, 2, 3, 4] }, { label: 'Tue', values: [4, 0, 2] }]} />);
