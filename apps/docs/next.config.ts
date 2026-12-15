import cli from '../cli/package.json';
import type { NextConfig } from 'next';
import { createMDX } from 'fumadocs-mdx/next';
import { fileURLToPath } from 'node:url';

const withMDX = createMDX();

const config: NextConfig = {
  env: { NEXT_PUBLIC_INKUI_VERSION: cli.version },
  outputFileTracingRoot: fileURLToPath(new URL('../../', import.meta.url)),
};

export default withMDX(config);
