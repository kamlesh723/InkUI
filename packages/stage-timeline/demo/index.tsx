import React from 'react';
import { render } from 'ink';
import { StageTimeline } from '../src/index.js';

render(<StageTimeline stages={[{ label: 'Build', startMs: 0, durationMs: 60 }, { label: 'Test', startMs: 30, durationMs: 60 }]} width={9} />);
