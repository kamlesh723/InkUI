import { describe, it, expect } from 'vitest';
import { Spinner } from './index.js';
describe('Spinner', () => {
  it('exports Spinner from the package entry point', () => {
    expect(typeof Spinner).toBe('function');
  });
});
