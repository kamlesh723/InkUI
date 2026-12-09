import { describe, it, expect } from 'vitest';
import { KeyHint } from './index.js';

describe('KeyHint', () => {
  it('exports KeyHint from the package entry point', () => {
    expect(typeof KeyHint).toBe('function');
  });
});
