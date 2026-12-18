import React from 'react';
import { Box, Text } from 'ink';

export interface HeatmapProps {
  rows: readonly { label: string; values: readonly number[] }[];
}

export function Heatmap({ rows }: HeatmapProps) {
  if (!rows.length) return <Text>No data</Text>;
  let peak = 0;
  for (const row of rows) {
    for (const value of row.values) {
      if (Number.isFinite(value)) peak = Math.max(peak, value);
    }
  }
  function cell(value: number) {
    if (!Number.isFinite(value) || value < 0) return '?';
    return value === 0 ? '.' : '░▒▓█'[Math.max(0, Math.ceil(value / peak * 4) - 1)];
  }
  return <Box flexDirection="column">
    {rows.map((row, index) => <Text key={index}>{row.values.map(cell).join('')} {row.label}</Text>)}
    <Text dimColor>0 . ░ ▒ ▓ █ {peak}</Text>
  </Box>;
}
