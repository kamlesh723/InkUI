import React from 'react';
import { render } from 'ink';
import { VersionMatrix } from '../src/index.js';

render(<VersionMatrix environments={[{ name: 'staging', deployed: '2.1.0', desired: '2.1.0' }, { name: 'prod', deployed: '2.0.0', desired: '2.1.0' }]} />);
