import React from 'react';
import { render } from 'ink';
import { SampleCoverage } from '../src/index.js';

render(<SampleCoverage regions={[{ name: 'east', observed: 150, minimum: 100 }, { name: 'west', observed: 30, minimum: 100 }]} />);
