import React, { useState } from 'react';
import { render } from 'ink';
import { NumberStepper } from '../src/index.js';

function App() {
  const [value, setValue] = useState<number>(3);
  return <NumberStepper label="Retries" min={0} max={4} value={value} onChange={setValue} />;
}

render(<App />);
