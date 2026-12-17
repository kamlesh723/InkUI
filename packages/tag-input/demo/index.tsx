import React, { useState } from 'react';
import { render } from 'ink';
import { TagInput } from '../src/index.js';

function App() {
  const [value, setValue] = useState<string[]>(['build']);
  return <TagInput label="Tags" value={value} onChange={setValue} />;
}

render(<App />);
