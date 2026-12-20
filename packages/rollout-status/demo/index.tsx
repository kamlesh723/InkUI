import React from 'react';
import { render } from 'ink';
import { RolloutStatus } from '../src/index.js';

render(<RolloutStatus services={[{ name: 'api', ready: 2, desired: 3 }, { name: 'worker', ready: 1, desired: 1 }]} />);
