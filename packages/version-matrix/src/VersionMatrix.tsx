import React from 'react';
import { Box, Text } from 'ink';

export interface EnvironmentVersion {
  name: string;
  deployed?: string;
  desired: string;
}

export interface VersionMatrixProps {
  environments: readonly EnvironmentVersion[];
}

export function VersionMatrix({ environments }: VersionMatrixProps) {
  if (!environments.length) return <Text>No environments</Text>;

  function describe(row: EnvironmentVersion) {
    if (!row.deployed) return row.name + ' ? → ' + row.desired + ' · unknown';
    if (row.deployed === row.desired) return row.name + ' ' + row.deployed + ' · current';
    return row.name + ' ' + row.deployed + ' → ' + row.desired + ' · differs';
  }

  return <Box flexDirection="column">
    {environments.map((row, index) => <Text key={index}>{describe(row)}</Text>)}
  </Box>;
}
