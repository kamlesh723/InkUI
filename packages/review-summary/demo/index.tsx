import React from 'react';
import { render } from 'ink';
import { ReviewSummary } from '../src/index.js';

render(<ReviewSummary fields={[{ id: 'region', label: 'Region', value: 'eu-west' }]} />);
