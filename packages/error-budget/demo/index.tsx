import React from 'react';
import { render } from 'ink';
import { ErrorBudget } from '../src/index.js';

render(<ErrorBudget failures={3} allowance={10} />);
