import type { NextConfig } from 'next';
import { createMDX } from 'fumadocs-mdx/next';
import { fileURLToPath } from 'node:url';

const withMDX = createMDX();

const config: NextConfig = {
  outputFileTracingRoot: fileURLToPath(new URL('../../', import.meta.url)),
};

export default withMDX(config);
