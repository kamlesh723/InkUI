import React from 'react';
import { Text } from 'ink';

export interface ObservationWindowProps {
  startedAtMs: number;
  nowMs: number;
  requiredMs: number;
}

export function ObservationWindow({ startedAtMs, nowMs, requiredMs }: ObservationWindowProps) {
  const elapsed = nowMs - startedAtMs;
  if (!Number.isFinite(elapsed) || !Number.isFinite(requiredMs) || requiredMs < 0) return <Text>Observation window unavailable</Text>;
  if (elapsed < 0) return <Text>Observation window pending</Text>;
  const remaining = requiredMs - elapsed;
  const state = remaining > 0 ? remaining + 'ms remaining' : 'complete';
  return <Text>Observed {elapsed}ms · {state}</Text>;
}
