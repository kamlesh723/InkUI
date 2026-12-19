import { source } from '@/lib/source';

export default function sitemap() {
  const base = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://inkui-lib.vercel.app';
  return ['/', '/components', '/changelog', ...source.getPages().map(page => page.url)]
    .map(path => ({ url: new URL(path, base).href }));
}
