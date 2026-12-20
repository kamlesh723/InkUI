import React from 'react';
import { render } from 'ink';
import { TrafficSplit } from '../src/index.js';

render(<TrafficSplit targets={[{ name: 'stable', weight: 90 }, { name: 'canary', weight: 10 }]} />);
