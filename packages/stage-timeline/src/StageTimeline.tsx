import React from 'react';
import { Box, Text } from 'ink';

export interface StageSpan {
  label: string;
  startMs: number;
  durationMs: number;
}

export interface StageTimelineProps {
  stages: readonly StageSpan[];
  width?: number;
}

export function StageTimeline({ stages, width = 24 }: StageTimelineProps) {
  const rows = stages.filter(s => s.startMs >= 0 && s.durationMs >= 0 &&
    Number.isFinite(s.startMs + s.durationMs));
  if (!rows.length) return <Text>No stages</Text>;
  const cells = Number.isFinite(width) ? Math.max(1, Math.min(120, Math.floor(width))) : 24;
  const elapsed = rows.reduce((max, s) => Math.max(max, s.startMs + s.durationMs), 0);
  return <Box flexDirection="column">
    {rows.map(({ label, startMs, durationMs }, i) => {
      const start = elapsed ? Math.min(cells - 1, Math.floor(startMs / elapsed * cells)) : 0;
      const end = durationMs ? Math.max(start + 1, Math.ceil((startMs + durationMs) / elapsed * cells)) : start;
      const bar = '·'.repeat(start) + '█'.repeat(end - start) + '·'.repeat(cells - end);
      return <Text key={i}>{label} {bar} {durationMs}ms</Text>;
    })}
    <Text>Elapsed {elapsed}ms</Text>
  </Box>;
}
