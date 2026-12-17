import React, { useState } from 'react';
import { render } from 'ink';
import { Toggle } from '../src/index.js';

function App() {
  const [value, setValue] = useState<boolean>(false);
  return <Toggle label="Telemetry" value={value} onChange={setValue} />;
}

render(<App />);
