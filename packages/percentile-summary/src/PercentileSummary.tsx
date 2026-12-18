import React from 'react';
import { Box, Text } from 'ink';

export interface PercentileSummaryProps {
  samples: readonly number[];
  unit?: string;
}

export function PercentileSummary({ samples, unit = '' }: PercentileSummaryProps) {
  const data = samples.filter(Number.isFinite);
  if (!data.length) return <Text>No data</Text>;
  data.sort((a, b) => a - b);
  return <Box flexDirection="column">
    <Text>Samples {data.length}</Text>
    {[50, 90, 95, 99].map(percent => {
      const index = Math.ceil(data.length * percent / 100) - 1;
      return <Text key={percent}>p{percent} {data[index]}{unit}</Text>;
    })}
  </Box>;
}
