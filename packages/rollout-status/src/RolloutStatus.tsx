import React from 'react';
import { Box, Text } from 'ink';

export interface RolloutService {
  name: string;
  ready: number;
  desired: number;
}

export interface RolloutStatusProps {
  services: readonly RolloutService[];
}

export function RolloutStatus({ services }: RolloutStatusProps) {
  if (!services.length) return <Text>No services</Text>;

  function describe(row: RolloutService) {
    const valid = Number.isSafeInteger(row.ready) && Number.isSafeInteger(row.desired) && row.ready >= 0 && row.desired >= 0;
    if (!valid) return row.name + ' · unknown';
    let state = 'updating';
    if (row.ready >= row.desired && row.desired > 0) state = 'ready';
    if (row.desired === 0 && row.ready === 0) state = 'scaled down';
    return row.name + ' ' + row.ready + '/' + row.desired + ' ready · ' + state;
  }

  return <Box flexDirection="column">
    {services.map((row, index) => <Text key={index}>{describe(row)}</Text>)}
  </Box>;
}
