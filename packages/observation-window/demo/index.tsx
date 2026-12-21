import React from 'react';
import { render } from 'ink';
import { ObservationWindow } from '../src/index.js';

render(<ObservationWindow startedAtMs={1000} nowMs={3500} requiredMs={5000} />);
