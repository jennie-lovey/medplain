'use client';

import { useState, useRef, type DragEvent, type ChangeEvent } from 'react';

interface Props {
  onScan: (text: string, imageBase64?: string) => Promise<string | null>;
  isLoading: boolean;
}

export default function NewScanArea({ onScan, isLoading }: Props) {
  const [text, setText] = useState('');
  const [imageBase64, setImageBase64] = useState<string | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [isDragOver, setIsDragOver] = useState(false);
  const [scanResult, setScanResult] = useState<string | null>(null);

  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleImageFile = (file: File) => {
    if (!file.type.startsWith('image/')) return;
    const reader = new FileReader();
    reader.onload = () => {
      setImageBase64(reader.result as string);
      setImagePreview(URL.createObjectURL(file));
    };
    reader.readAsDataURL(file);
  };

  const handleDragOver = (e: DragEvent) => {
    e.preventDefault();
    setIsDragOver(true);
  };

  const handleDragLeave = () => {
    setIsDragOver(false);
  };

  const handleDrop = (e: DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
    const file = e.dataTransfer.files?.[0];
    if (file) {
      handleImageFile(file);
    }
  };

  const handleFileSelect = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      handleImageFile(file);
    }
  };

  const removeImage = () => {
    if (imagePreview) URL.revokeObjectURL(imagePreview);
    setImageBase64(null);
    setImagePreview(null);
  };

  const handleScanSubmit = async () => {
    if (!text.trim() && !imageBase64) return;
    const result = await onScan(text, imageBase64 ?? undefined);
    if (result) {
      setScanResult(result);
    }
  };

  const handleReset = () => {
    setText('');
    setScanResult(null);
    removeImage();
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 24, padding: '24px 32px', width: '100%', overflowY: 'auto', height: '100%' }}>
      {/* Header */}
      <div>
        <h1 style={{ fontSize: 28, fontWeight: 800, color: '#fff', letterSpacing: '-0.5px' }} className="gradient-text">
          New Medical Scan
        </h1>
        <p style={{ fontSize: 14, color: 'var(--text-secondary)', marginTop: 4 }}>
          Upload a prescription image, medical report, or paste doctor notes to translate medical jargon into plain English.
        </p>
      </div>

      {!scanResult ? (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: 24 }}>
          {/* Left panel: Upload and Input */}
          <div className="glass-panel" style={{ padding: 24, display: 'flex', flexDirection: 'column', gap: 20, minHeight: 450, position: 'relative' }}>
            {/* Upload Area */}
            <div
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
              onDrop={handleDrop}
              onClick={() => fileInputRef.current?.click()}
              style={{
                border: isDragOver ? '2px dashed var(--color-accent)' : '2px dashed rgba(255, 255, 255, 0.1)',
                borderRadius: 12,
                padding: '32px 16px',
                textAlign: 'center',
                cursor: 'pointer',
                background: isDragOver ? 'rgba(6, 182, 212, 0.05)' : 'rgba(255, 255, 255, 0.01)',
                transition: 'all 0.3s ease',
                position: 'relative',
              }}
              className={isLoading ? 'scanner-active' : ''}
            >
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleFileSelect}
                style={{ display: 'none' }}
                disabled={isLoading}
              />
              {imagePreview ? (
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12 }}>
                  <img
                    src={imagePreview}
                    alt="Prescription preview"
                    style={{ maxHeight: 160, borderRadius: 8, border: '1px solid rgba(255,255,255,0.1)' }}
                  />
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <span style={{ fontSize: 13, color: '#fff' }}>Image uploaded</span>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        removeImage();
                      }}
                      style={{
                        background: 'rgba(239, 68, 68, 0.15)',
                        border: 'none',
                        color: '#ef4444',
                        cursor: 'pointer',
                        padding: '4px 8px',
                        borderRadius: 6,
                        fontSize: 12,
                        fontWeight: 600,
                      }}
                    >
                      Remove
                    </button>
                  </div>
                </div>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12 }}>
                  <div style={{ width: 48, height: 48, borderRadius: 12, background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.05)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--color-accent)' }}>
                    <svg width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5}>
                      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                      <polyline points="17 8 12 3 7 8" />
                      <line x1="12" y1="3" x2="12" y2="15" />
                    </svg>
                  </div>
                  <div>
                    <p style={{ fontSize: 14, fontWeight: 600, color: '#fff' }}>Drag prescription image here</p>
                    <p style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 4 }}>or click to browse local files (PNG, JPG)</p>
                  </div>
                </div>
              )}
            </div>

            {/* Jargon Text Input */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8, flex: 1 }}>
              <label style={{ fontSize: 12, fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: 0.5 }}>
                Medical Jargon / Description Text
              </label>
              <textarea
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder="Type details or add notes if there's no prescription image..."
                disabled={isLoading}
                style={{
                  width: '100%',
                  flex: 1,
                  background: 'rgba(0,0,0,0.2)',
                  border: '1px solid rgba(255,255,255,0.06)',
                  borderRadius: 12,
                  padding: 14,
                  color: '#fff',
                  fontSize: 14,
                  resize: 'none',
                  outline: 'none',
                  lineHeight: 1.6,
                  fontFamily: 'inherit',
                }}
              />
            </div>

            <button
              onClick={handleScanSubmit}
              disabled={isLoading || (!text.trim() && !imageBase64)}
              style={{
                background: 'linear-gradient(135deg, #06b6d4 0%, #0891b2 100%)',
                color: '#000',
                border: 'none',
                borderRadius: 12,
                padding: '14px',
                fontSize: 14,
                fontWeight: 800,
                cursor: (isLoading || (!text.trim() && !imageBase64)) ? 'not-allowed' : 'pointer',
                opacity: (isLoading || (!text.trim() && !imageBase64)) ? 0.4 : 1,
                boxShadow: (isLoading || (!text.trim() && !imageBase64)) ? 'none' : '0 4px 20px rgba(6, 182, 212, 0.25)',
                transition: 'all 0.2s',
              }}
            >
              {isLoading ? 'Scanning Jargon...' : 'Simplify Report Now'}
            </button>
          </div>

          {/* Right panel: Tips & Instructions */}
          <div className="glass-panel" style={{ padding: 24, display: 'flex', flexDirection: 'column', gap: 20 }}>
            <h3 style={{ fontSize: 18, fontWeight: 700, color: '#fff' }}>Quick Instructions</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              <div style={{ display: 'flex', gap: 12 }}>
                <div style={{ width: 24, height: 24, borderRadius: '50%', background: 'rgba(6, 182, 212, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--color-accent)', fontSize: 12, fontWeight: 700, flexShrink: 0 }}>
                  1
                </div>
                <div>
                  <h4 style={{ fontSize: 14, fontWeight: 600, color: '#fff' }}>Provide Medical Context</h4>
                  <p style={{ fontSize: 12, color: 'var(--text-secondary)', marginTop: 4 }}>
                    Drop a prescription paper, blood work PDF snapshot, or manually type out medical terminology from your document.
                  </p>
                </div>
              </div>

              <div style={{ display: 'flex', gap: 12 }}>
                <div style={{ width: 24, height: 24, borderRadius: '50%', background: 'rgba(168, 85, 247, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--color-purple)', fontSize: 12, fontWeight: 700, flexShrink: 0 }}>
                  2
                </div>
                <div>
                  <h4 style={{ fontSize: 14, fontWeight: 600, color: '#fff' }}>Automated OCR & Simplification</h4>
                  <p style={{ fontSize: 12, color: 'var(--text-secondary)', marginTop: 4 }}>
                    DeepSeek analyzes the images, detects key terms, translates clinical descriptions, and prepares summary reports.
                  </p>
                </div>
              </div>

              <div style={{ display: 'flex', gap: 12 }}>
                <div style={{ width: 24, height: 24, borderRadius: '50%', background: 'rgba(16, 185, 129, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--color-emerald)', fontSize: 12, fontWeight: 700, flexShrink: 0 }}>
                  3
                </div>
                <div>
                  <h4 style={{ fontSize: 14, fontWeight: 600, color: '#fff' }}>Review & Chat</h4>
                  <p style={{ fontSize: 12, color: 'var(--text-secondary)', marginTop: 4 }}>
                    Read terms explained in plain English, and ask questions to clarify follow-up treatments, doses, or symptoms.
                  </p>
                </div>
              </div>
            </div>

            <div style={{ marginTop: 'auto', background: 'rgba(6, 182, 212, 0.04)', border: '1px solid rgba(6, 182, 212, 0.1)', borderRadius: 12, padding: 16 }}>
              <div style={{ display: 'flex', gap: 10, color: 'var(--color-accent)' }}>
                <svg width={18} height={18} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                  <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
                  <line x1="12" y1="9" x2="12" y2="13" />
                  <line x1="12" y1="17" x2="12.01" y2="17" />
                </svg>
                <span style={{ fontSize: 13, fontWeight: 700 }}>Medical Notice</span>
              </div>
              <p style={{ fontSize: 11, color: 'var(--text-secondary)', marginTop: 8, lineHeight: 1.5 }}>
                MedPlain is an information summarizer tool. It translates medical terminology for educational understanding and does not replace medical advice, diagnoses, or prescriptions from qualified healthcare specialists.
              </p>
            </div>
          </div>
        </div>
      ) : (
        /* Result comparison dashboard */
        <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: 24 }}>
            {/* Input Jargon Summary */}
            <div className="glass-panel" style={{ padding: 24, display: 'flex', flexDirection: 'column', gap: 12 }}>
              <h3 style={{ fontSize: 16, fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: 0.5 }}>
                Original Medical Jargon
              </h3>
              <div style={{ background: 'rgba(0,0,0,0.15)', padding: 16, borderRadius: 10, flex: 1, minHeight: 180, overflowY: 'auto' }}>
                {imagePreview && (
                  <img
                    src={imagePreview}
                    alt="Prescription"
                    style={{ width: '100%', maxHeight: 140, objectFit: 'contain', borderRadius: 6, marginBottom: 12 }}
                  />
                )}
                <p style={{ color: 'var(--text-secondary)', fontSize: 14, lineHeight: 1.6, whiteSpace: 'pre-wrap' }}>
                  {text || '[Scan from image prescription]'}
                </p>
              </div>
            </div>

            {/* Simplified Jargon */}
            <div className="glass-panel" style={{ padding: 24, display: 'flex', flexDirection: 'column', gap: 12, borderLeft: '1px solid rgba(6, 182, 212, 0.25)' }}>
              <h3 style={{ fontSize: 16, fontWeight: 700, color: 'var(--color-accent)', textTransform: 'uppercase', letterSpacing: 0.5 }}>
                MedPlain Explanation
              </h3>
              <div style={{ background: 'rgba(6, 182, 212, 0.02)', border: '1px solid rgba(6, 182, 212, 0.08)', padding: 16, borderRadius: 10, flex: 1, minHeight: 180, overflowY: 'auto' }}>
                <p style={{ color: '#fff', fontSize: 14, lineHeight: 1.6, whiteSpace: 'pre-wrap' }}>
                  {scanResult}
                </p>
              </div>
            </div>
          </div>

          {/* Reset / Actions */}
          <div style={{ display: 'flex', gap: 12, justifyContent: 'flex-end' }}>
            <button
              onClick={handleReset}
              style={{
                background: 'rgba(255,255,255,0.04)',
                border: '1px solid rgba(255,255,255,0.08)',
                color: '#fff',
                borderRadius: 10,
                padding: '10px 20px',
                fontSize: 14,
                fontWeight: 600,
                cursor: 'pointer',
                transition: 'all 0.2s',
              }}
            >
              Analyze Another Document
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
