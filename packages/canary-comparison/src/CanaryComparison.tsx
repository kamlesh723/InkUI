import React from 'react';
import { Box, Text } from 'ink';

export interface RequestCounts {
  requests: number;
  errors: number;
}

export interface CanaryComparisonProps {
  stable: RequestCounts;
  canary: RequestCounts;
}

export function CanaryComparison({ stable, canary }: CanaryComparisonProps) {
  function rate({ requests, errors }: RequestCounts) {
    if (!Number.isSafeInteger(requests) || !Number.isSafeInteger(errors) || requests <= 0 || errors < 0 || errors > requests) return undefined;
    return 100 * (errors / requests);
  }

  function describe(counts: RequestCounts, value: number | undefined) {
    return value === undefined ? 'N/A' : value.toFixed(2) + '% (' + counts.errors + '/' + counts.requests + ')';
  }

  const stableRate = rate(stable);
  const canaryRate = rate(canary);
  const difference = stableRate === undefined || canaryRate === undefined
    ? 'N/A'
    : (canaryRate - stableRate).toFixed(2) + ' pp';
  return <Box flexDirection="column">
    <Text>Stable {describe(stable, stableRate)}</Text>
    <Text>Canary {describe(canary, canaryRate)}</Text>
    <Text>Difference {difference}</Text>
  </Box>;
}
