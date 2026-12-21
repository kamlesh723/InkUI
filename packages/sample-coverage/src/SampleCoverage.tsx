import React from 'react';
import { Box, Text } from 'ink';

export interface RegionSample {
  name: string;
  observed: number;
  minimum: number;
}

export interface SampleCoverageProps {
  regions: readonly RegionSample[];
}

export function SampleCoverage({ regions }: SampleCoverageProps) {
  if (!regions.length) return <Text>No regions</Text>;
  return <Box flexDirection="column">
    {regions.map(({ name, observed, minimum }, index) => {
      if (![observed, minimum].every(value => Number.isSafeInteger(value) && value >= 0)) {
        return <Text key={index}>{name} ? · sample count unavailable</Text>;
      }
      const remaining = minimum - observed;
      const note = remaining > 0 ? 'need ' + remaining : 'enough samples';
      return <Text key={index}>{name} {observed}/{minimum} · {note}</Text>;
    })}
  </Box>;
}
