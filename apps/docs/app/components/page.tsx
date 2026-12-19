import SiteNav from '@/components/landing/SiteNav';
import meta from '@/content/components/meta.json';
import { source } from '@/lib/source';
import Gallery from './Gallery';

export const metadata = {
  title: 'Terminal component gallery',
  description: 'Try live previews of React and Ink terminal components, then copy the install command or open the TypeScript example.',
};

export default function Components() {
  const items = meta.pages.map(id => {
    const page = source.getPage(['components', id]);
    if (!page) throw new Error('Missing component docs for ' + id);
    return { id, title: page.data.title, description: page.data.description ?? '' };
  });
  return <>
    <SiteNav />
    <Gallery items={items} />
  </>;
}
