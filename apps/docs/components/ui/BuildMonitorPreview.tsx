'use client';

import { useState } from 'react';
import styles from './TerminalExamples.module.css';

const logs = [
  { level: 'INFO', message: 'Starting core and CLI jobs', color: '#7DD3FC' },
  { level: 'SUCCESS', message: 'Core compiled successfully', color: '#4ADE80' },
  { level: 'INFO', message: 'Checking CLI package files', color: '#7DD3FC' },
  { level: 'ERROR', message: 'Expected dist/cli.js in the package output', color: '#FCA5A5' },
];

export default function BuildMonitorPreview() {
  const [following, setFollowing] = useState(true);
  const visible = following ? logs.slice(1) : logs.slice(0, 3);
  return (
    <div className={styles.terminal}>
      <div role="group" aria-label="Build jobs">
        <div><strong style={{ color: '#4ADE80' }}>Succeeded</strong> Compile core · 00:02</div>
        <div><strong style={{ color: '#FCA5A5' }}>Failed</strong> Bundle CLI · 00:04</div>
        <div>↳ Missing dist/cli.js</div>
      </div>
      <div role="log" aria-label="Build output" aria-live="off">
        {visible.map(({ level, message, color }) => (
          <div key={message}><strong style={{ color }}>{level}</strong> {message}</div>
        ))}
      </div>
      <div className={styles.row}>
        <button type="button" onClick={() => setFollowing(value => !value)}>
          {following ? 'Show earlier logs' : 'Follow latest'}
        </button>
        <small role="status">{following ? 'Following · 2–4 / 4' : 'Paused · 1–3 / 4'}</small>
      </div>
    </div>
  );
}
