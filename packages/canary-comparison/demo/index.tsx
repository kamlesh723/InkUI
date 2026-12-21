import React from 'react';
import { render } from 'ink';
import { CanaryComparison } from '../src/index.js';

render(<CanaryComparison stable={{ requests: 1000, errors: 10 }} canary={{ requests: 200, errors: 2 }} />);
