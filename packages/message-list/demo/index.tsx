import React from 'react';
import { render } from 'ink';
import { MessageList } from '../src/index.js';

render(<MessageList messages={[{ id: 'first', author: 'Assistant', body: 'Build complete.' }]} />);
