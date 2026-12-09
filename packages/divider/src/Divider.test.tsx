import { describe, it, expect } from 'vitest';
import { Divider } from './index.js';

describe('Divider', () => {
  it('exports Divider from the package entry point', () => {
    expect(typeof Divider).toBe('function');
  });
});
