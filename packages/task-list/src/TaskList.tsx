import React, { useEffect, useState } from 'react';
import { stripVTControlCharacters } from 'node:util';
import { Box, Text } from 'ink';
import { darkTheme, type InkUITheme } from '@inkui-cli/core';

export type TaskStatus = 'pending' | 'running' | 'success' | 'error' | 'skipped';

export interface TaskItem {
  id: string;
  label: string;
  status: TaskStatus;
  detail?: string;
  /** When the job started, in milliseconds since the Unix epoch. */
  startedAt?: number;
  /** When the job finished, in milliseconds since the Unix epoch. */
  finishedAt?: number;
}

export interface TaskListProps {
  /** Jobs in display order. The caller owns their execution and state. */
  tasks: readonly TaskItem[];
  theme?: InkUITheme;
}

const STATUS: Record<TaskStatus, { label: string; color: keyof InkUITheme['colors'] }> = {
  pending: { label: 'Pending', color: 'muted' },
  running: { label: 'Running', color: 'primary' },
  success: { label: 'Succeeded', color: 'success' },
  error: { label: 'Failed', color: 'error' },
  skipped: { label: 'Skipped', color: 'warning' },
};

function singleLine(value: string): string {
  return stripVTControlCharacters(value)
    .replace(/[\r\n\t]+/g, ' ')
    .replace(/[\x00-\x1f\x7f-\x9f]/g, '');
}

function formatElapsed(task: TaskItem, now: number): string {
  if (task.status === 'pending') return '—';

  const start = task.startedAt;
  const end = task.status === 'running' ? now : task.finishedAt;
  if (start === undefined || end === undefined) return '—';

  const duration = end - start;
  if (!Number.isFinite(duration)) return '—';

  const seconds = Math.floor(Math.max(0, duration) / 1000);
  const minutes = Math.floor(seconds / 60);
  const clock = `${String(minutes % 60).padStart(2, '0')}:${String(seconds % 60).padStart(2, '0')}`;
  return minutes < 60 ? clock : `${Math.floor(minutes / 60)}:${clock}`;
}

export function TaskList({ tasks, theme = darkTheme }: TaskListProps) {
  const [now, setNow] = useState(Date.now);
  const hasLiveTimer = tasks.some(task => task.status === 'running' && Number.isFinite(task.startedAt));

  useEffect(() => {
    if (!hasLiveTimer) return;
    setNow(Date.now());
    const timer = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(timer);
  }, [hasLiveTimer]);

  return (
    <Box flexDirection="column" width="100%">
      {tasks.length === 0 && <Text color={theme.colors.muted}>No tasks yet.</Text>}
      {tasks.map(task => {
        const status = STATUS[task.status];
        return (
          <Box key={task.id} flexDirection="column">
            <Box gap={1}>
              <Box width={9} flexShrink={0}>
                <Text bold color={theme.colors[status.color]}>{status.label}</Text>
              </Box>
              <Box flexGrow={1} flexShrink={1} minWidth={0}>
                <Text color={theme.colors.text} wrap="truncate-end">{singleLine(task.label)}</Text>
              </Box>
              <Box flexShrink={0}>
                <Text color={theme.colors.muted}>{formatElapsed(task, now)}</Text>
              </Box>
            </Box>
            {task.detail && (
              <Box paddingLeft={2}>
                <Text color={theme.colors.muted} wrap="truncate-end">{singleLine(task.detail)}</Text>
              </Box>
            )}
          </Box>
        );
      })}
    </Box>
  );
}
