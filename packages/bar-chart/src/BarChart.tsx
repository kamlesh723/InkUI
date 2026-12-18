import React from 'react';
import { Box, Text } from 'ink';

export interface BarChartProps {
  items: readonly { label: string; value: number }[];
  width?: number;
}

export function BarChart({ items, width = 20 }: BarChartProps) {
  if (!items.length) return <Text>No data</Text>;
  const cells = Number.isFinite(width) ? Math.max(1, Math.min(200, Math.floor(width))) : 20;
  const max = items.reduce((largest, item) => Number.isFinite(item.value) ? Math.max(largest, item.value) : largest, 0);
  return <Box flexDirection="column">
    {items.map(({ label, value }, index) => {
      const valid = Number.isFinite(value) && value >= 0;
      const length = valid && max > 0 ? Math.round(value / max * cells) : 0;
      return <Text key={index}>{'█'.repeat(length).padEnd(cells)} {label} {valid ? value : 'N/A'}</Text>;
    })}
  </Box>;
}
