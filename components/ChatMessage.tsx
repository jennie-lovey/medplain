'use client';

import type { Message } from '@/types';

interface Props {
  message: Message;
}

export default function ChatMessage({ message }: Props) {
  const isUser = message.role === 'user';

  return (
    <div
      style={{
        display: 'flex',
        justifyContent: isUser ? 'flex-end' : 'flex-start',
        animation: 'fadeIn 0.3s ease',
      }}
    >
      <div
        style={{
          maxWidth: '85%',
          padding: '14px 18px',
          borderRadius: 12,
          fontSize: 14,
          lineHeight: 1.6,
          whiteSpace: 'pre-wrap',
          wordBreak: 'break-word',
          ...(isUser
            ? {
                background: '#3a3a3a',
                color: '#fff',
                borderBottomRightRadius: 4,
              }
            : {
                background: '#2a2a2a',
                color: '#d0d0d0',
                borderBottomLeftRadius: 4,
                border: '1px solid #333',
              }),
        }}
      >
        {!isUser && (
          <div
            style={{
              fontSize: 11,
              fontWeight: 600,
              color: '#888',
              textTransform: 'uppercase',
              letterSpacing: 1,
              marginBottom: 6,
            }}
          >
            Plain English
          </div>
        )}
        <div>{message.content}</div>
      </div>
      <style jsx>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(8px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
}
