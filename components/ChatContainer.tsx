'use client';

import { useRef, useEffect } from 'react';
import ChatMessage from './ChatMessage';
import type { Message } from '@/types';

interface Props {
  messages: Message[];
}

export default function ChatContainer({ messages }: Props) {
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  if (messages.length === 0) {
    return (
      <div
        style={{
          flex: 1,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: 24,
        }}
      >
        <div style={{ textAlign: 'center', maxWidth: 400 }}>
          <svg
            width={40}
            height={40}
            viewBox="0 0 24 24"
            fill="none"
            stroke="#666"
            strokeWidth={1.5}
            style={{ margin: '0 auto' }}
          >
            <path d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
          </svg>
          <h2 style={{ fontSize: 18, fontWeight: 600, color: '#fff', marginTop: 16 }}>
            Paste your prescription or medical text
          </h2>
          <p style={{ fontSize: 14, color: '#888', marginTop: 8, lineHeight: 1.5 }}>
            I&apos;ll break it down into simple, easy-to-understand language.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div
      style={{
        flex: 1,
        overflowY: 'auto',
        padding: 24,
        display: 'flex',
        flexDirection: 'column',
        gap: 16,
      }}
    >
      {messages.map((msg) => (
        <ChatMessage key={msg.id} message={msg} />
      ))}
      <div ref={bottomRef} />
    </div>
  );
}
