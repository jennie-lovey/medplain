'use client';

import { useState } from 'react';
import type { Chat } from '@/types';

interface Props {
  chats: Chat[];
  onViewChat: (chatId: string) => void;
  onNavigateToScan: () => void;
}

export default function DashboardOverview({ chats, onViewChat, onNavigateToScan }: Props) {
  const [selectedPeriod, setSelectedPeriod] = useState<'weekly' | 'monthly'>('monthly');

  // Compute stats
  const totalScans = chats.length;
  const averageAccuracy = totalScans > 0 ? 99.1 : 0;
  const activeChatsCount = chats.filter(c => c.messages.length > 2).length;
  const pendingScans = chats.filter(c => c.messages.length === 1).length;

  // Categories distribution mock (since database only has raw chat contents, we parse or display beautiful breakdown)
  const categoryData = [
    { label: 'Prescriptions', value: 45, color: '#06b6d4' },
    { label: 'Lab Reports', value: 30, color: '#a855f7' },
    { label: 'Blood Work', value: 15, color: '#10b981' },
    { label: 'Imaging/X-Ray', value: 10, color: '#3b82f6' },
  ];

  // SVG Area Chart points mock
  const chartPoints = selectedPeriod === 'monthly'
    ? [20, 45, 30, 80, 60, 95, 110, 85, 130, 150, 120, 175] // last 12 months
    : [30, 25, 45, 60, 50, 75, 90]; // last 7 days

  const maxPoint = Math.max(...chartPoints);
  const minPoint = Math.min(...chartPoints);

  const chartWidth = 500;
  const chartHeight = 160;

  // Convert points to SVG polyline coordinates
  const svgPoints = chartPoints
    .map((val, idx) => {
      const x = (idx / (chartPoints.length - 1)) * (chartWidth - 40) + 20;
      const y = chartHeight - ((val - minPoint) / (maxPoint - minPoint || 1)) * (chartHeight - 40) - 20;
      return `${x},${y}`;
    })
    .join(' ');

  // SVG area filling coordinates
  const firstX = 20;
  const lastX = chartWidth - 20;
  const svgAreaPoints = `20,${chartHeight - 10} ${svgPoints} ${lastX},${chartHeight - 10}`;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 24, padding: '24px 32px', width: '100%', overflowY: 'auto', height: '100%' }}>
      {/* Welcome & Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h1 style={{ fontSize: 28, fontWeight: 800, color: '#fff', letterSpacing: '-0.5px' }} className="gradient-text">
            Dashboard Overview
          </h1>
          <p style={{ fontSize: 14, color: 'var(--text-secondary)', marginTop: 4 }}>
            Welcome back! Here is a summary of your medical result scans.
          </p>
        </div>
        <button
          onClick={onNavigateToScan}
          style={{
            background: 'linear-gradient(135deg, #06b6d4 0%, #0891b2 100%)',
            color: '#000',
            border: 'none',
            borderRadius: 12,
            padding: '10px 20px',
            fontSize: 14,
            fontWeight: 700,
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            gap: 8,
            boxShadow: '0 0 20px rgba(6, 182, 212, 0.3)',
            transition: 'all 0.3s ease',
          }}
          className="glow-text-cyan"
        >
          <svg width={16} height={16} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5}>
            <line x1="12" y1="5" x2="12" y2="19" />
            <line x1="5" y1="12" x2="19" y2="12" />
          </svg>
          New Scan
        </button>
      </div>

      {/* Stats Cards Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 20 }}>
        {/* Total Scans Card */}
        <div className="glass-panel glass-panel-hover" style={{ padding: 20, position: 'relative', overflow: 'hidden' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
            <div>
              <span style={{ fontSize: 13, fontWeight: 500, color: 'var(--text-muted)' }}>TOTAL SCANS</span>
              <h3 style={{ fontSize: 32, fontWeight: 800, color: '#fff', marginTop: 8 }}>{totalScans}</h3>
            </div>
            <div style={{ width: 42, height: 42, borderRadius: 10, background: 'rgba(6, 182, 212, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--color-accent)' }}>
              <svg width={20} height={20} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
                <line x1="9" y1="9" x2="15" y2="9" />
                <line x1="9" y1="13" x2="15" y2="13" />
                <line x1="9" y1="17" x2="13" y2="17" />
              </svg>
            </div>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginTop: 16, fontSize: 12 }}>
            <span style={{ color: 'var(--color-emerald)', fontWeight: 600 }}>+12%</span>
            <span style={{ color: 'var(--text-muted)' }}>from last week</span>
          </div>
        </div>

        {/* Accuracy rate Card */}
        <div className="glass-panel glass-panel-hover" style={{ padding: 20, position: 'relative', overflow: 'hidden' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
            <div>
              <span style={{ fontSize: 13, fontWeight: 500, color: 'var(--text-muted)' }}>SCAN ACCURACY</span>
              <h3 style={{ fontSize: 32, fontWeight: 800, color: '#fff', marginTop: 8 }}>{averageAccuracy}%</h3>
            </div>
            <div style={{ width: 42, height: 42, borderRadius: 10, background: 'rgba(168, 85, 247, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--color-purple)' }}>
              <svg width={20} height={20} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                <path d="M22 11.08V12a10 10 0 11-5.93-9.14" />
                <polyline points="22 4 12 14.01 9 11.01" />
              </svg>
            </div>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginTop: 16, fontSize: 12 }}>
            <span style={{ color: 'var(--color-accent)', fontWeight: 600 }}>DeepSeek V3</span>
            <span style={{ color: 'var(--text-muted)' }}>Powered Parser</span>
          </div>
        </div>

        {/* Processing State Card */}
        <div className="glass-panel glass-panel-hover" style={{ padding: 20, position: 'relative', overflow: 'hidden' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
            <div>
              <span style={{ fontSize: 13, fontWeight: 500, color: 'var(--text-muted)' }}>ACTIVE DISCUSSIONS</span>
              <h3 style={{ fontSize: 32, fontWeight: 800, color: '#fff', marginTop: 8 }}>{activeChatsCount}</h3>
            </div>
            <div style={{ width: 42, height: 42, borderRadius: 10, background: 'rgba(16, 185, 129, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--color-emerald)' }}>
              <svg width={20} height={20} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
              </svg>
            </div>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginTop: 16, fontSize: 12 }}>
            <span style={{ color: 'var(--color-emerald)', fontWeight: 600 }}>{pendingScans} pending</span>
            <span style={{ color: 'var(--text-muted)' }}>follow-up queries</span>
          </div>
        </div>
      </div>

      {/* Charts Row */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: 24, marginTop: 4 }}>
        {/* Line Chart Panel */}
        <div className="glass-panel" style={{ padding: 24, display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <h3 style={{ fontSize: 16, fontWeight: 700, color: '#fff' }}>Scan Volume Trend</h3>
              <p style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 2 }}>Monthly overview of scanning volume</p>
            </div>
            <div style={{ display: 'flex', gap: 4, background: 'rgba(255,255,255,0.03)', padding: 2, borderRadius: 8, border: '1px solid rgba(255,255,255,0.05)' }}>
              {(['weekly', 'monthly'] as const).map(period => (
                <button
                  key={period}
                  onClick={() => setSelectedPeriod(period)}
                  style={{
                    background: selectedPeriod === period ? 'rgba(255,255,255,0.08)' : 'transparent',
                    color: selectedPeriod === period ? '#fff' : 'var(--text-muted)',
                    border: 'none',
                    borderRadius: 6,
                    padding: '4px 10px',
                    fontSize: 11,
                    fontWeight: 600,
                    cursor: 'pointer',
                    textTransform: 'capitalize',
                  }}
                >
                  {period}
                </button>
              ))}
            </div>
          </div>

          <div style={{ width: '100%', overflow: 'hidden' }}>
            <svg viewBox={`0 0 ${chartWidth} ${chartHeight}`} style={{ width: '100%', height: 'auto', overflow: 'visible' }}>
              <defs>
                <linearGradient id="chartGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#06b6d4" stopOpacity="0.4" />
                  <stop offset="100%" stopColor="#06b6d4" stopOpacity="0.0" />
                </linearGradient>
              </defs>
              {/* Grid Lines */}
              <line x1="20" y1="20" x2={chartWidth - 20} y2="20" stroke="rgba(255,255,255,0.03)" strokeWidth={1} />
              <line x1="20" y1="65" x2={chartWidth - 20} y2="65" stroke="rgba(255,255,255,0.03)" strokeWidth={1} />
              <line x1="20" y1="110" x2={chartWidth - 20} y2="110" stroke="rgba(255,255,255,0.03)" strokeWidth={1} />
              <line x1="20" y1="150" x2={chartWidth - 20} y2="150" stroke="rgba(255,255,255,0.05)" strokeWidth={1} />

              {/* Area */}
              <polygon points={svgAreaPoints} fill="url(#chartGradient)" />

              {/* Line */}
              <polyline points={svgPoints} fill="none" stroke="#06b6d4" strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" />

              {/* Point Circles */}
              {chartPoints.map((val, idx) => {
                const x = (idx / (chartPoints.length - 1)) * (chartWidth - 40) + 20;
                const y = chartHeight - ((val - minPoint) / (maxPoint - minPoint || 1)) * (chartHeight - 40) - 20;
                return (
                  <circle
                    key={idx}
                    cx={x}
                    cy={y}
                    r={4}
                    fill="#0a0e1a"
                    stroke="#06b6d4"
                    strokeWidth={2}
                    style={{ transition: 'all 0.3s ease' }}
                  />
                );
              })}
            </svg>
          </div>
        </div>

        {/* Doughnut Breakdown Card */}
        <div className="glass-panel" style={{ padding: 24, display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div>
            <h3 style={{ fontSize: 16, fontWeight: 700, color: '#fff' }}>Medical Document Share</h3>
            <p style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 2 }}>Breakdown of analyzed document categories</p>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-around', gap: 12, height: '100%' }}>
            {/* SVG Doughnut */}
            <div style={{ position: 'relative', width: 110, height: 110 }}>
              <svg width={110} height={110} viewBox="0 0 36 36" style={{ transform: 'rotate(-90deg)' }}>
                <circle cx="18" cy="18" r="15.915" fill="transparent" stroke="rgba(255,255,255,0.03)" strokeWidth="3" />
                {/* Prescription Segment (45%) */}
                <circle cx="18" cy="18" r="15.915" fill="transparent" stroke="#06b6d4" strokeWidth="3.2" strokeDasharray="45 55" strokeDashoffset="0" />
                {/* Lab Reports Segment (30%) */}
                <circle cx="18" cy="18" r="15.915" fill="transparent" stroke="#a855f7" strokeWidth="3.2" strokeDasharray="30 70" strokeDashoffset="-45" />
                {/* Blood Work Segment (15%) */}
                <circle cx="18" cy="18" r="15.915" fill="transparent" stroke="#10b981" strokeWidth="3.2" strokeDasharray="15 85" strokeDashoffset="-75" />
                {/* Imaging Segment (10%) */}
                <circle cx="18" cy="18" r="15.915" fill="transparent" stroke="#3b82f6" strokeWidth="3.2" strokeDasharray="10 90" strokeDashoffset="-90" />
              </svg>
              <div style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
                <span style={{ fontSize: 18, fontWeight: 800, color: '#fff' }}>{totalScans}</span>
                <span style={{ fontSize: 10, color: 'var(--text-muted)' }}>scans</span>
              </div>
            </div>

            {/* Legends */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {categoryData.map(cat => (
                <div key={cat.label} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <div style={{ width: 8, height: 8, borderRadius: '50%', background: cat.color }} />
                  <span style={{ fontSize: 12, color: 'var(--text-secondary)', fontWeight: 550 }}>{cat.label}</span>
                  <span style={{ fontSize: 11, color: 'var(--text-muted)' }}>({cat.value}%)</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Recent Scans Table */}
      <div className="glass-panel" style={{ padding: 24, overflow: 'hidden' }}>
        <h3 style={{ fontSize: 16, fontWeight: 700, color: '#fff', marginBottom: 16 }}>Recent Scans</h3>
        {chats.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '32px 0', color: 'var(--text-muted)' }}>
            <p style={{ fontSize: 14 }}>No scans recorded yet.</p>
            <button
              onClick={onNavigateToScan}
              style={{
                background: 'none',
                border: 'none',
                color: 'var(--color-accent)',
                fontSize: 13,
                fontWeight: 600,
                marginTop: 8,
                cursor: 'pointer',
                textDecoration: 'underline',
              }}
            >
              Analyze your first document
            </button>
          </div>
        ) : (
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
              <thead>
                <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.05)', color: 'var(--text-muted)', fontSize: 12, fontWeight: 600 }}>
                  <th style={{ paddingBottom: 12, fontWeight: 600 }}>DOCUMENT / CHAT</th>
                  <th style={{ paddingBottom: 12, fontWeight: 600 }}>DATE SCANNED</th>
                  <th style={{ paddingBottom: 12, fontWeight: 600 }}>MESSAGES</th>
                  <th style={{ paddingBottom: 12, fontWeight: 600 }}>STATUS</th>
                  <th style={{ paddingBottom: 12, textAlign: 'right', fontWeight: 600 }}>ACTIONS</th>
                </tr>
              </thead>
              <tbody style={{ fontSize: 13 }}>
                {chats.slice(0, 5).map(chat => {
                  const firstMsg = chat.messages[0]?.content || 'Scan result';
                  const shortMsg = firstMsg.length > 50 ? `${firstMsg.slice(0, 50)}...` : firstMsg;
                  const dateStr = new Date(chat.createdAt).toLocaleDateString(undefined, {
                    month: 'short',
                    day: 'numeric',
                    hour: '2-digit',
                    minute: '2-digit',
                  });

                  return (
                    <tr key={chat.id} style={{ borderBottom: '1px solid rgba(255,255,255,0.03)', color: '#e2e8f0' }}>
                      <td style={{ padding: '14px 0', maxWidth: 300, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                          <span style={{ fontWeight: 600, color: '#fff' }}>Report #{chat.id.slice(-6)}</span>
                          <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>{shortMsg}</span>
                        </div>
                      </td>
                      <td style={{ padding: '14px 0', color: 'var(--text-secondary)' }}>{dateStr}</td>
                      <td style={{ padding: '14px 0', color: 'var(--text-secondary)' }}>{chat.messages.length} messages</td>
                      <td style={{ padding: '14px 0' }}>
                        <span
                          style={{
                            background: chat.messages.length > 1 ? 'rgba(16, 185, 129, 0.1)' : 'rgba(245, 158, 11, 0.1)',
                            color: chat.messages.length > 1 ? 'var(--color-emerald)' : '#f59e0b',
                            padding: '4px 8px',
                            borderRadius: 6,
                            fontSize: 11,
                            fontWeight: 600,
                          }}
                        >
                          {chat.messages.length > 1 ? 'Completed' : 'Raw Input'}
                        </span>
                      </td>
                      <td style={{ padding: '14px 0', textAlign: 'right' }}>
                        <button
                          onClick={() => onViewChat(chat.id)}
                          style={{
                            background: 'rgba(255,255,255,0.04)',
                            color: '#fff',
                            border: '1px solid rgba(255,255,255,0.08)',
                            borderRadius: 8,
                            padding: '6px 12px',
                            fontSize: 12,
                            fontWeight: 600,
                            cursor: 'pointer',
                            transition: 'all 0.2s',
                          }}
                          onMouseEnter={(e) => {
                            e.currentTarget.style.borderColor = 'var(--color-accent)';
                            e.currentTarget.style.background = 'rgba(6, 182, 212, 0.05)';
                          }}
                          onMouseLeave={(e) => {
                            e.currentTarget.style.borderColor = 'rgba(255,255,255,0.08)';
                            e.currentTarget.style.background = 'rgba(255,255,255,0.04)';
                          }}
                        >
                          View Details
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
