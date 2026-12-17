import React, { useState } from 'react';
import { render } from 'ink';
import { SegmentedControl } from '../src/index.js';

function App() {
  const [value, setValue] = useState<string>('Dev');
  return <SegmentedControl options={['Dev', 'Stage', 'Prod']} value={value} onChange={setValue} />;
}

render(<App />);
