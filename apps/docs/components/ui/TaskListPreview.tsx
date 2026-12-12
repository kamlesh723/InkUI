'use client';

import { useEffect, useState } from 'react';

const builds = [
  { name: 'Build core', duration: 2, detail: 'Compiled theme tokens' },
  { name: 'Build installer', duration: 4, detail: 'Bundled the component registry' },
  { name: 'Build documentation', duration: 6, detail: 'Production pages generated' },
];

export default function TaskListPreview() {
  const [seconds, setSeconds] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => setSeconds(value => (value + 1) % 10), 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <ul aria-label="Parallel package builds" style={{ width: '100%', minWidth: 0, margin: 0, listStyle: 'none', padding: '4px 12px', fontFamily: 'var(--font-geist-mono, monospace)', fontSize: '0.8rem' }}>
      {builds.map(build => {
        const done = seconds >= build.duration;
        const elapsed = String(Math.min(seconds, build.duration)).padStart(2, '0');
        return (
          <li key={build.name} style={{ display: 'grid', gridTemplateColumns: '9ch minmax(0, 1fr) 5ch', gap: '2px 8px', marginBottom: 8 }}>
            <strong style={{ color: done ? '#4ADE80' : '#38BDF8' }}>{done ? 'Succeeded' : 'Running'}</strong>
            <span style={{ color: '#E2E8F0', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{build.name}</span>
            <span style={{ color: '#94A3B8' }}>00:{elapsed}</span>
            <span style={{ gridColumn: '2 / -1', color: '#94A3B8' }}>{done ? build.detail : 'Compiling workspace package'}</span>
          </li>
        );
      })}
    </ul>
  );
}
