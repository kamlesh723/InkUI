import React from 'react';
import { Box, Text } from 'ink';

export interface CapacityResource {
  name: string;
  used: number;
  limit: number;
  unit?: string;
}

export interface CapacityReportProps {
  resources: readonly CapacityResource[];
}

export function CapacityReport({ resources }: CapacityReportProps) {
  if (!resources.length) return <Text>No resources</Text>;

  function describe(row: CapacityResource) {
    if (!Number.isFinite(row.used) || !Number.isFinite(row.limit) || row.used < 0 || row.limit < 0) {
      return row.name + ' · unknown';
    }
    const unit = row.unit ?? '';
    const headroom = row.limit - row.used;
    let status = 'at limit';
    if (headroom) {
      const amount = Number(Math.abs(headroom).toFixed(6));
      status = amount + unit + (headroom > 0 ? ' free' : ' over');
    }
    return row.name + ' ' + row.used + '/' + row.limit + unit + ' · ' + status;
  }

  return <Box flexDirection="column">
    {resources.map((row, index) => <Text key={index}>{describe(row)}</Text>)}
  </Box>;
}
