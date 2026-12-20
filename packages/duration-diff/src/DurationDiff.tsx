import React from 'react';
import { Box, Text } from 'ink';

export interface DurationComparison {
  label: string;
  beforeMs: number;
  afterMs: number;
}

export interface DurationDiffProps {
  stages: readonly DurationComparison[];
}

export function DurationDiff({ stages }: DurationDiffProps) {
  const rows = stages.filter(s => Number.isFinite(s.beforeMs) && Number.isFinite(s.afterMs)
    && s.beforeMs >= 0 && s.afterMs >= 0);
  if (!rows.length) return <Text>No comparisons</Text>;
  return <Box flexDirection="column">
    {rows.map(({ label, beforeMs, afterMs }, i) => {
      const delta = afterMs - beforeMs;
      const sign = delta > 0 ? '+' : '';
      const percent = delta / beforeMs * 100;
      const relative = !beforeMs ? 'no baseline' : Number.isFinite(percent)
        ? sign + percent.toFixed(1) + '%' : 'out of range';
      const change = delta ? sign + delta + 'ms, ' + relative : 'unchanged';
      return <Text key={i}>{label} {afterMs}ms ({change})</Text>;
    })}
  </Box>;
}
