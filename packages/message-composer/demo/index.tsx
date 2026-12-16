import React, { useState } from 'react';
import { Box, Text, render } from 'ink';
import { MessageComposer } from '../src/index.js';

function App() {
  const [draft, setDraft] = useState('');
  const [sent, setSent] = useState('');
  return <Box flexDirection="column"><Text>{sent}</Text><MessageComposer value={draft} onChange={setDraft} onSubmit={text => { setSent(text); setDraft(''); }} /></Box>;
}

render(<App />);
