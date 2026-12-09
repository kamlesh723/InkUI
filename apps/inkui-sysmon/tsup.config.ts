import { defineConfig } from 'tsup';

export default defineConfig({
  entry: ['src/cli.tsx'],
  format: ['esm'],
  outDir: 'dist',
  external: ['react', 'ink'],
});
