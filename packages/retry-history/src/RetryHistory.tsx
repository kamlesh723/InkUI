import React from 'react';
import { Box, Text } from 'ink';

export interface RetryAttempt {
  status: 'failed' | 'passed';
  durationMs: number;
  delayBeforeMs?: number;
  detail?: string;
}

export interface RetryHistoryProps {
  attempts: readonly RetryAttempt[];
}

export function RetryHistory({ attempts }: RetryHistoryProps) {
  const rows = attempts.filter(a => Number.isFinite(a.durationMs) && a.durationMs >= 0
    && Number.isFinite(a.delayBeforeMs ?? 0) && (a.delayBeforeMs ?? 0) >= 0);
  if (!rows.length) return <Text>No attempts</Text>;
  const work = rows.reduce((total, a) => total + a.durationMs, 0);
  const wait = rows.reduce((total, a) => total + (a.delayBeforeMs ?? 0), 0);
  return <Box flexDirection="column">
    {rows.map(({ status, durationMs, delayBeforeMs, detail }, i) =>
      <Text key={i}>#{i + 1} {status} {durationMs}ms{delayBeforeMs ? ' (+' + delayBeforeMs + 'ms wait)' : ''}{detail ? ' — ' + detail : ''}</Text>
    )}
    <Text>Work {work}ms · Wait {wait}ms</Text>
  </Box>;
}
