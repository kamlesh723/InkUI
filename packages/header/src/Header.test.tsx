import { describe, it, expect } from 'vitest';
import { Header } from './index.js';

describe('Header', () => {
  it('exports Header from the package entry point', () => {
    expect(typeof Header).toBe('function');
  });
});
