import React, { useState } from 'react';
import { render, Text } from 'ink';
import { CommandPalette } from '../src/index.js';

function App() {
  const [result, setResult] = useState('');
  if (result) return <Text>{result}</Text>;
  return <CommandPalette
    commands={[
      { id: 'logs', label: 'Open build logs', keywords: ['output'] },
      { id: 'retry', label: 'Retry failed jobs', disabled: true },
    ]}
    onSelect={command => setResult(command.label)}
    onCancel={() => setResult('Closed')}
  />;
}

render(<App />);
