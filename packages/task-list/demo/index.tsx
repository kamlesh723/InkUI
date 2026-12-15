import React, { useEffect, useState } from 'react';
import { Box, Text, render, useApp } from 'ink';
import { TaskList, type TaskItem } from '../src/index.js';

const builds = [
  { id: 'core', label: 'Build core', duration: 1600, detail: 'Compiled theme tokens' },
  { id: 'cli', label: 'Build installer', duration: 3200, detail: 'Bundled the component registry' },
  { id: 'docs', label: 'Build documentation', duration: 4400, detail: 'Production pages generated' },
];

function Demo() {
  const { exit } = useApp();
  const [tasks, setTasks] = useState<TaskItem[]>(() => {
    const startedAt = Date.now();
    return builds.map(({ id, label }) => ({
      id, label, startedAt, status: 'running', detail: 'Compiling workspace package',
    }));
  });

  useEffect(() => {
    const timers = builds.map(build => setTimeout(() => {
      const finishedAt = Date.now();
      setTasks(previous => previous.map(task => task.id === build.id
        ? { ...task, status: 'success', detail: build.detail, finishedAt }
        : task));
    }, build.duration));
    return () => timers.forEach(clearTimeout);
  }, []);

  useEffect(() => {
    if (!tasks.every(task => task.status === 'success')) return;
    const timer = setTimeout(exit, 350);
    return () => clearTimeout(timer);
  }, [exit, tasks]);

  return (
    <Box flexDirection="column" gap={1}>
      <Text bold>Parallel package builds</Text>
      <TaskList tasks={tasks} />
    </Box>
  );
}

await render(<Demo />).waitUntilExit();
