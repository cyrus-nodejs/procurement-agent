'use client';

import { useState } from 'react';
import { MessageBubble } from './message-bubble';

interface Message {
  role: string;
  content: string;
}

export function ChatWindow() {
  const [messages, setMessages] =
    useState<Message[]>([]);

  const [input, setInput] =
    useState('');

  async function send() {
    if (!input.trim()) return;

    const response =
      await fetch(
        `${process.env.NEXT_PUBLIC_AGENT_URL}/review`,
        {
          method: 'POST',

          headers: {
            'Content-Type':
              'application/json',
          },

          body: JSON.stringify({
            message: input,
          }),
        },
      );

    const result =
      await response.json();

    setMessages((prev) => [
      ...prev,

      {
        role: 'user',
        content: input,
      },

      {
        role: 'assistant',
        content:
          result.message ??
          'Operation completed',
      },
    ]);

    setInput('');
  }

  return (
    <div className="border rounded p-4">
      <div className="h-96 overflow-y-auto mb-4">
        {messages.map(
          (message, index) => (
            <MessageBubble
              key={index}
              role={message.role}
              content={
                message.content
              }
            />
          ),
        )}
      </div>

      <div className="flex gap-2">
        <input
          className="border rounded px-3 py-2 flex-1"
          placeholder="Review my operations..."
          value={input}
          onChange={(e) =>
            setInput(
              e.target.value,
            )
          }
        />

        <button
          className="border px-4 rounded"
          onClick={send}
        >
          Send
        </button>
      </div>
    </div>
  );
}