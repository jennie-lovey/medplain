'use client';

import { useState, useRef, useEffect, type KeyboardEvent, type ChangeEvent } from 'react';

interface Props {
  onSend: (text: string, imageBase64?: string) => void;
  disabled: boolean;
}

export default function InputArea({ onSend, disabled }: Props) {
  const [text, setText] = useState('');
  const [imageBase64, setImageBase64] = useState<string | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!disabled && textareaRef.current) {
      textareaRef.current.focus();
    }
  }, [disabled]);

  const canSend = (text.trim().length > 0 || imageBase64 !== null) && !disabled;

  const handleSend = () => {
    if (!canSend) return;
    onSend(text.trim(), imageBase64 ?? undefined);
    setText('');
    setImageBase64(null);
    setImagePreview(null);
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
    }
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const handleInput = () => {
    const el = textareaRef.current;
    if (!el) return;
    el.style.height = 'auto';
    el.style.height = Math.min(el.scrollHeight, 120) + 'px';
  };

  const handleImageSelect = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      const result = reader.result as string;
      setImageBase64(result);
      setImagePreview(URL.createObjectURL(file));
    };
    reader.readAsDataURL(file);

    e.target.value = '';
  };

  const removeImage = () => {
    if (imagePreview) URL.revokeObjectURL(imagePreview);
    setImageBase64(null);
    setImagePreview(null);
  };

  return (
    <div style={{ padding: '16px 24px 20px', borderTop: '1px solid #333' }}>
      {imagePreview && (
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 8,
            marginBottom: 8,
            padding: '6px 10px',
            background: '#2a2a2a',
            borderRadius: 8,
            border: '1px solid #444',
          }}
        >
          <img
            src={imagePreview}
            alt="Prescription preview"
            style={{
              width: 48,
              height: 48,
              objectFit: 'cover',
              borderRadius: 6,
              border: '1px solid #555',
            }}
          />
          <span style={{ flex: 1, fontSize: 12, color: '#888' }}>Image attached</span>
          <button
            onClick={removeImage}
            style={{
              background: 'none',
              border: 'none',
              color: '#888',
              cursor: 'pointer',
              padding: 4,
              borderRadius: 4,
              display: 'flex',
              fontSize: 16,
              lineHeight: 1,
            }}
          >
            &times;
          </button>
        </div>
      )}

      <div
        style={{
          display: 'flex',
          alignItems: 'flex-end',
          gap: 8,
          background: '#2a2a2a',
          border: '1px solid #444',
          borderRadius: 12,
          padding: '8px 8px 8px 12px',
        }}
      >
        <button
          onClick={() => fileInputRef.current?.click()}
          disabled={disabled}
          style={{
            background: 'none',
            border: 'none',
            color: '#666',
            cursor: disabled ? 'not-allowed' : 'pointer',
            padding: '4px 2px',
            borderRadius: 6,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexShrink: 0,
            opacity: disabled ? 0.3 : undefined,
          }}
          title="Upload prescription image"
        >
          <svg width={20} height={20} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5}>
            <path d="M15.172 7l-6.586 6.586a2 2 0 102.828 2.828l6.414-6.586a4 4 0 00-5.656-5.656l-6.415 6.585a6 6 0 108.486 8.486L20.5 13" />
          </svg>
        </button>
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          onChange={handleImageSelect}
          style={{ display: 'none' }}
        />

        <textarea
          ref={textareaRef}
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={handleKeyDown}
          onInput={handleInput}
          placeholder="Type prescription text or upload an image..."
          rows={1}
          disabled={disabled}
          style={{
            flex: 1,
            background: 'transparent',
            border: 'none',
            outline: 'none',
            color: '#fff',
            fontSize: 14,
            fontFamily: 'inherit',
            resize: 'none',
            maxHeight: 120,
            lineHeight: 1.5,
          }}
        />
        <button
          onClick={handleSend}
          disabled={!canSend}
          style={{
            background: 'none',
            border: 'none',
            color: canSend ? '#fff' : '#666',
            cursor: canSend ? 'pointer' : 'not-allowed',
            padding: 6,
            borderRadius: 8,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexShrink: 0,
            opacity: canSend ? 1 : 0.3,
          }}
        >
          <svg width={20} height={20} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
            <path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z" />
          </svg>
        </button>
      </div>
      <p
        style={{
          textAlign: 'center',
          fontSize: 11,
          color: '#555',
          marginTop: 10,
        }}
      >
        Always consult your doctor before following any medical advice.
      </p>
    </div>
  );
}
