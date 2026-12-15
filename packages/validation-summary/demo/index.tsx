import React from 'react';
import { render } from 'ink';
import { ValidationSummary } from '../src/index.js';

render(<ValidationSummary issues={[{ id: 'port', field: 'Port', message: 'Enter a number from 1 to 65535.' }]} />);
