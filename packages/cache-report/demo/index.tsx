import React from 'react';
import { render } from 'ink';
import { CacheReport } from '../src/index.js';

render(<CacheReport entries={[{ label: 'Build', status: 'hit' }, { label: 'Test', status: 'miss' }, { label: 'Deploy', status: 'bypass' }]} />);
