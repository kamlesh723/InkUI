import { describe, it, expect } from 'vitest';
import { Badge } from './index.js';

describe('Badge', () => {
  it('exports Badge from the package entry point', () => {
    expect(typeof Badge).toBe('function');
  });
});
