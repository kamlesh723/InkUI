'use client';

import { useState } from 'react';
import Link from 'next/link';
import ComponentPreview from '@/components/ui/ComponentPreview';
import styles from './gallery.module.css';

type Item = { id: string; title: string; description: string };

export default function Gallery({ items }: { items: Item[] }) {
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState('histogram');
  const results = items.filter(item =>
    [item.title, item.description, item.id.replaceAll('-', ' '), item.id].some(
      text => text.toLowerCase().includes(query.trim().toLowerCase())
    )
  );
  const active = results.find(item => item.id === selected) ?? results[0];
  return <main className={styles.gallery}>
    <h1>Terminal components</h1>
    <p>Explore {items.length} browser demos. Copy the install command to add the TypeScript source to your Ink project.</p>
    <div className={styles.grid}>
      <div>
        <input type="search" aria-label="Search components" placeholder="Search components…" value={query}
          onChange={e => {
            setQuery(e.target.value);
            setSelected(e.target.value.trim().toLowerCase() || 'histogram');
          }} />
        <div className={styles.list} key={query}>
          {results.map(item => <button key={item.id} aria-pressed={item === active}
            onClick={() => setSelected(item.id)}>{item.title}</button>)}
        </div>
      </div>
      {active ? <section key={active.id}>
        <h2>{active.title}</h2>
        <p>{active.description}</p>
        <ComponentPreview id={active.id} />
        <Link href={'/docs/components/' + active.id}>View {active.title} code and usage →</Link>
      </section> : <p role="status">No matches. Try “chart” or “input”.</p>}
    </div>
  </main>;
}
