import React from 'react';
import { Box, Text } from 'ink';

export interface TrafficTarget {
  name: string;
  weight: number;
}

export interface TrafficSplitProps {
  targets: readonly TrafficTarget[];
}

export function TrafficSplit({ targets }: TrafficSplitProps) {
  if (!targets.length) return <Text>No targets</Text>;
  const total = targets.reduce((sum, target) => sum + target.weight, 0);
  const validWeights = targets.every(target => Number.isFinite(target.weight) && target.weight >= 0);

  function describe(row: TrafficTarget) {
    const share = validWeights && Number.isFinite(total) && total > 0 ? (100 * (row.weight / total)).toFixed(1) + '%' : 'N/A';
    return row.name + ' ' + share;
  }

  return <Box flexDirection="column">
    {targets.map((row, index) => <Text key={index}>{describe(row)}</Text>)}
  </Box>;
}
