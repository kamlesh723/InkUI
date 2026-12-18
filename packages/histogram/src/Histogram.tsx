import React from 'react';
import { Box, Text } from 'ink';

export interface HistogramProps {
  samples: readonly number[];
  thresholds: readonly number[];
  width?: number;
}

export function Histogram({ samples, thresholds, width = 20 }: HistogramProps) {
  const data = samples.filter(Number.isFinite);
  if (!data.length) return <Text>No data</Text>;
  const cells = Number.isFinite(width) ? Math.max(1, Math.min(200, Math.floor(width))) : 20;
  const limits = Array.from(new Set(thresholds.filter(Number.isFinite))).sort((a, b) => a - b);
  const counts = Array<number>(limits.length + 1).fill(0);
  for (const value of data) {
    const index = limits.findIndex(limit => value <= limit);
    counts[index < 0 ? limits.length : index]++;
  }
  const peak = counts.reduce((a, b) => Math.max(a, b), 0);
  return <Box flexDirection="column">
    {counts.map((count, index) => {
      const lower = index > 0 ? '> ' + limits[index - 1] : '';
      const upper = index < limits.length ? '≤ ' + limits[index] : '';
      const label = [lower, upper].filter(Boolean).join(' and ') || 'All';
      return <Text key={index}>{label}  {count} {'█'.repeat(Math.round(count / peak * cells))}</Text>;
    })}
  </Box>;
}
