'use client';

import { useEffect, useState } from 'react';

const BUILD_LOGS = [
  { level: 'INFO', color: '#38BDF8', message: 'Resolving workspace dependencies' },
  { level: 'DEBUG', color: '#94A3B8', message: 'Restored package manager cache' },
  { level: 'INFO', color: '#38BDF8', message: 'Building component bundles' },
  { level: 'WARN', color: '#FBBF24', message: 'Using fallback fonts for docs examples' },
  { level: 'SUCCESS', color: '#4ADE80', message: 'Component bundles built' },
  { level: 'ERROR', color: '#F87171', message: 'Terminal snapshot changed on Windows' },
  { level: 'INFO', color: '#38BDF8', message: 'Retrying terminal snapshot test' },
  { level: 'SUCCESS', color: '#4ADE80', message: 'All tests passed' },
];

export default function LogViewPreview() {
  const [latest, setLatest] = useState(3);
  const [pausedAt, setPausedAt] = useState<number | null>(null);
  const lastVisible = pausedAt ?? latest;
  const firstVisible = lastVisible - 3;

  useEffect(() => {
    const timer = setInterval(() => setLatest(line => line + 1), 1100);
    return () => clearInterval(timer);
  }, []);

  return (
    <div style={{ width: '100%', minWidth: 0, padding: '4px 12px', fontFamily: 'var(--font-geist-mono, monospace)', fontSize: '0.8rem' }}>
      {Array.from({ length: 4 }, (_, index) => {
        const line = firstVisible + index;
        const { level, color, message } = BUILD_LOGS[line % BUILD_LOGS.length];
        return (
          <div key={line} style={{ display: 'grid', gridTemplateColumns: '7ch minmax(0, 1fr)', gap: 8, marginBottom: 4 }}>
            <strong style={{ color }}>{level}</strong>
            <span style={{ color: '#CBD5E1', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
              {message}
            </span>
          </div>
        );
      })}
      <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginTop: 12 }}>
        <span style={{ color: '#94A3B8' }}>{pausedAt === null ? 'Following' : 'Paused'}</span>
        <button
          type="button"
          onClick={() => setPausedAt(pausedAt === null ? latest : null)}
          style={{ border: '1px solid #334155', color: '#E2E8F0', borderRadius: 4, padding: '2px 8px' }}
        >
          {pausedAt === null ? 'Pause' : 'Resume'}
        </button>
      </div>
    </div>
  );
}
