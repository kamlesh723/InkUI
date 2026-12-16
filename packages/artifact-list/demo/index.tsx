import React from 'react';
import { render } from 'ink';
import { ArtifactList } from '../src/index.js';

render(<ArtifactList artifacts={[
  { id: 'web', path: 'app.js', bytes: 2048, budget: 1024 },
  { id: 'css', path: 'style.css', bytes: 512 }
]} />);
