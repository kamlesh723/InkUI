import React from 'react';
import { render } from 'ink';
import { CapacityReport } from '../src/index.js';

render(<CapacityReport resources={[{ name: 'CPU', used: 6, limit: 8, unit: ' cores' }, { name: 'Memory', used: 17, limit: 16, unit: ' GiB' }]} />);
