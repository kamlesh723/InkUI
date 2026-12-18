import React from 'react';
import { render } from 'ink';
import { BarChart } from '../src/index.js';

render(<BarChart items={[{ label: 'Build', value: 4 }, { label: 'Test', value: 2 }]} width={6} />);
