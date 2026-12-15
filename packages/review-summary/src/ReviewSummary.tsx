import React from 'react';
import { Box, Text } from 'ink';

export interface ReviewField {
  id: string;
  label: string;
  value: string | number | boolean;
  sensitive?: boolean;
}

export interface ReviewSummaryProps {
  fields: readonly ReviewField[];
  title?: string;
}

export function ReviewSummary({ fields, title = 'Review settings' }: ReviewSummaryProps) {
  return <Box flexDirection="column">
    <Text bold>{title}</Text>
    {fields.length === 0 && <Text>No settings to review</Text>}
    {fields.map(field => <Text key={field.id}>
      <Text bold>{field.label}: </Text>{field.sensitive ? '[hidden]' : String(field.value)}
    </Text>)}
  </Box>;
}
