import React, { useState } from 'react';
import { Box, Text, useInput, useStdin } from 'ink';
import { stripVTControlCharacters } from 'node:util';

export interface ChatMessage {
  id: string;
  author: string;
  body: string;
}

export interface MessageListProps {
  messages: readonly ChatMessage[];
  maxVisible?: number;
  focus?: boolean;
}

export function MessageList({ messages, maxVisible = 5, focus = true }: MessageListProps) {
  const [anchor, setAnchor] = useState<string | null>(null);
  const count = Number.isFinite(maxVisible) ? Math.max(1, Math.floor(maxVisible)) : 5;
  const tail = Math.max(0, messages.length - count);
  const start = anchor === null ? tail : Math.max(0, Math.min(tail, messages.findIndex(m => m.id === anchor)));
  const { isRawModeSupported } = useStdin();
  useInput((_, key) => {
    if (key.end || (key.downArrow && start + 1 >= tail)) setAnchor(null);
    else if (key.upArrow && start > 0) setAnchor(messages[start - 1].id);
    else if (key.downArrow && start < tail) setAnchor(messages[start + 1].id);
  }, { isActive: focus && Boolean(isRawModeSupported) });
  return <Box flexDirection="column">
    {!messages.length && <Text>No messages yet</Text>}
    {messages.slice(start, start + count).map(message =>
      <Box key={message.id} flexDirection="column">
        <Text bold>{stripVTControlCharacters(message.author)}</Text>
        <Text>{stripVTControlCharacters(message.body)}</Text>
      </Box>
    )}
    {anchor !== null && <Text dimColor>Reading history · End for latest</Text>}
  </Box>;
}
