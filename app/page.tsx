'use client';

import { useState } from 'react';

type PlanName = 'Essential plan' | 'Advanced' | 'Global plan';

interface Plan {
  name: PlanName;
  description: string;
  monthlyPrice: number;
  yearlyPrice: number;
  savePct: number;
  features: string[];
  badgeColor: string;
  badgeTextColor: string;
  ctaSolid: boolean;
  themeColor: string;
  hoverBorder: string;
  bgCheckmark: string;
  hoverShadow: string;
}

export default function PricingPage() {
  const [billingPeriod, setBillingPeriod] = useState<'monthly' | 'yearly'>('yearly');
  const [hoveredCard, setHoveredCard] = useState<string | null>(null);
  const [selectedPlan, setSelectedPlan] = useState<Plan | null>(null);
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', agree: false });
  const [formSubmitted, setFormSubmitted] = useState(false);

  const plans: Plan[] = [
    {
      name: 'Essential plan',
      description: 'Perfect for small teams handling payments and transfers daily.',
      monthlyPrice: 299,
      yearlyPrice: 249,
      savePct: 15,
      badgeColor: '#dbeafe', // light blue
      badgeTextColor: '#2563eb', // dark blue
      ctaSolid: true,
      themeColor: '#2563eb',
      hoverBorder: '#3b82f6',
      bgCheckmark: '#dbeafe',
      hoverShadow: 'rgba(37, 99, 235, 0.15)',
      features: [
        'Up to 10 team seats',
        'Role-based permissions',
        'Tracking dashboard',
        'Payment scheduling',
        'Priority email support',
        'Monthly finance reports',
      ],
    },
    {
      name: 'Advanced',
      description: 'For small teams and startups sending, receiving and managing global payments.',
      monthlyPrice: 599,
      yearlyPrice: 449,
      savePct: 25,
      badgeColor: '#dcfce7', // light green
      badgeTextColor: '#16a34a', // dark green
      ctaSolid: false,
      themeColor: '#16a34a',
      hoverBorder: '#22c55e',
      bgCheckmark: '#dcfce7',
      hoverShadow: 'rgba(22, 163, 74, 0.15)',
      features: [
        'Up to 10 team seats',
        'Role-based permissions',
        'Tracking dashboard',
        'Payment scheduling',
        'Priority email support',
        'Monthly finance reports',
      ],
    },
    {
      name: 'Global plan',
      description: 'Built for scaling companies with finance teams and compliance needs.',
      monthlyPrice: 999,
      yearlyPrice: 549,
      savePct: 45,
      badgeColor: '#f3e8ff', // light purple
      badgeTextColor: '#9333ea', // dark purple
      ctaSolid: false,
      themeColor: '#9333ea',
      hoverBorder: '#a855f7',
      bgCheckmark: '#f3e8ff',
      hoverShadow: 'rgba(147, 51, 234, 0.15)',
      features: [
        'Up to 10 team seats',
        'Role-based permissions',
        'Tracking dashboard',
        'Payment scheduling',
        'Priority email support',
        'Monthly finance reports',
      ],
    },
  ];

  const handleOpenTrial = (plan: Plan) => {
    setSelectedPlan(plan);
    setFormData({ name: '', email: '', agree: false });
    setFormSubmitted(false);
    setShowModal(true);
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.agree) return;
    setFormSubmitted(true);
  };

  return (
    <div style={{ minHeight: '100vh', width: '100%', position: 'relative', zIndex: 1, padding: '80px 24px 100px' }}>
      {/* Background vertical grid lines */}
      <div className="grid-overlay">
        {[...Array(12)].map((_, i) => (
          <div key={i} className="grid-line" />
        ))}
      </div>

      {/* Header Container */}
      <div style={{ maxWidth: 800, margin: '0 auto 60px', textAlign: 'center', position: 'relative', zIndex: 2 }}>
        <span style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-muted)', letterSpacing: '0.1em', textTransform: 'uppercase' }}>
          Plans & Pricing
        </span>
        <h1 className="pricing-title" style={{ fontSize: 'min(48px, 9vw)', color: 'var(--text-dark)', marginTop: 12, marginBottom: 16, lineHeight: 1.1 }}>
          Flexible pricing for<br />growing banks
        </h1>
        <p style={{ fontSize: 16, color: 'var(--text-muted)', maxWidth: 500, margin: '0 auto 32px', lineHeight: 1.5 }}>
          Optimize payment accuracy and manage transfers with secure workflows.
        </p>

        {/* Toggle Pill Container */}
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: 16 }}>
          <div className="toggle-container">
            {/* Sliding background slider */}
            <div
              className="toggle-slider"
              style={{
                width: 90,
                transform: billingPeriod === 'yearly' ? 'translateX(90px)' : 'translateX(0px)',
              }}
            />
            <button
              onClick={() => setBillingPeriod('monthly')}
              className={`toggle-btn ${billingPeriod === 'monthly' ? 'active' : ''}`}
              style={{ width: 90 }}
            >
              Monthly
            </button>
            <button
              onClick={() => setBillingPeriod('yearly')}
              className={`toggle-btn ${billingPeriod === 'yearly' ? 'active' : ''}`}
              style={{ width: 90 }}
            >
              Yearly
            </button>
          </div>

          {/* Save indicator pill */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 6, opacity: billingPeriod === 'yearly' ? 1 : 0.4, transition: 'opacity 0.3s' }}>
            <svg width={24} height={16} viewBox="0 0 24 16" fill="none" style={{ color: '#2563eb' }}>
              <path d="M2 14C5 8 10 3 20 2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
              <polyline points="15 6 20 2 17 -3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <span style={{ fontSize: 12, fontWeight: 600, color: '#2563eb' }}>Save 20%</span>
          </div>
        </div>
      </div>

      {/* Pricing Grid */}
      <div
        style={{
          maxWidth: 1100,
          margin: '0 auto 60px',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: 24,
          position: 'relative',
          zIndex: 2,
          alignItems: 'stretch',
        }}
      >
        {plans.map((plan) => {
          const currentPrice = billingPeriod === 'yearly' ? plan.yearlyPrice : plan.monthlyPrice;

          return (
            <div
              key={plan.name}
              className="card-shadow"
              onMouseEnter={() => setHoveredCard(plan.name)}
              onMouseLeave={() => setHoveredCard(null)}
              style={{
                background: '#ffffff',
                borderRadius: 24,
                border: plan.name === 'Essential plan'
                  ? `1.5px solid #bfdbfe`
                  : hoveredCard === plan.name
                    ? `1.5px solid ${plan.themeColor}`
                    : '1.5px solid var(--border-color)',
                boxShadow: hoveredCard === plan.name 
                  ? `0 20px 25px -5px ${plan.hoverShadow}, 0 10px 10px -5px ${plan.hoverShadow}` 
                  : plan.name === 'Essential plan'
                    ? '0 1px 3px rgba(0, 0, 0, 0.02), 0 8px 24px rgba(37, 99, 235, 0.05)'
                    : '0 1px 3px rgba(0, 0, 0, 0.02), 0 8px 24px rgba(149, 157, 165, 0.1)',
                transform: hoveredCard === plan.name ? 'translateY(-6px)' : 'translateY(0)',
                transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                display: 'flex',
                flexDirection: 'column',
                overflow: 'hidden',
              }}
            >
              {/* Card top billing discount badge */}
              <div
                style={{
                  height: 48,
                  background: billingPeriod === 'yearly' && (plan.name === 'Essential plan' || hoveredCard === plan.name) 
                    ? plan.badgeColor 
                    : 'transparent',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  borderBottom: '1px solid var(--border-color)',
                  transition: 'background-color 0.3s',
                }}
              >
                {billingPeriod === 'yearly' && (plan.name === 'Essential plan' || hoveredCard === plan.name) && (
                  <span
                    className="animate-fade"
                    style={{
                      fontSize: 12,
                      fontWeight: 700,
                      color: plan.badgeTextColor,
                      letterSpacing: '-0.01em',
                    }}
                  >
                    Billed annually — save {plan.savePct}%
                  </span>
                )}
              </div>

              {/* Card Body */}
              <div style={{ padding: '32px 32px 40px', flex: 1, display: 'flex', flexDirection: 'column' }}>
                <h3 style={{ fontSize: 20, fontWeight: 700, color: 'var(--text-dark)', marginBottom: 8 }}>
                  {plan.name}
                </h3>
                <p style={{ fontSize: 13, color: 'var(--text-muted)', lineHeight: 1.5, marginBottom: 28, minHeight: 40 }}>
                  {plan.description}
                </p>

                {/* Price block */}
                <div style={{ display: 'flex', alignItems: 'baseline', gap: 6, marginBottom: 28 }}>
                  <span style={{ fontSize: 44, fontWeight: 800, color: 'var(--text-dark)', letterSpacing: '-0.02em' }}>
                    ${currentPrice}
                  </span>
                  <div style={{ display: 'flex', flexDirection: 'column' }}>
                    <span style={{ fontSize: 12, fontWeight: 600, color: 'var(--text-dark)' }}>monthly</span>
                    <span style={{ fontSize: 10, color: 'var(--text-muted)' }}>billed annually</span>
                  </div>
                </div>

                {/* CTA Button */}
                {(() => {
                  const isSolid = plan.ctaSolid || hoveredCard === plan.name;
                  return (
                    <button
                      onClick={() => handleOpenTrial(plan)}
                      style={{
                        width: '100%',
                        padding: '12px 18px',
                        borderRadius: 12,
                        fontSize: 14,
                        fontWeight: 700,
                        cursor: 'pointer',
                        border: isSolid ? 'none' : '1px solid var(--border-color)',
                        background: isSolid ? 'linear-gradient(135deg, #2563eb 0%, #1d4ed8 100%)' : '#ffffff',
                        color: isSolid ? '#ffffff' : 'var(--text-dark)',
                        boxShadow: isSolid ? '0 4px 14px rgba(37, 99, 235, 0.25)' : 'none',
                        transition: 'all 0.2s',
                        marginBottom: 32,
                      }}
                      onMouseEnter={(e) => {
                        if (isSolid) {
                          e.currentTarget.style.transform = 'scale(1.02)';
                          e.currentTarget.style.boxShadow = '0 6px 20px rgba(37, 99, 235, 0.35)';
                        } else {
                          e.currentTarget.style.borderColor = '#0f172a';
                          e.currentTarget.style.background = '#f8fafc';
                        }
                      }}
                      onMouseLeave={(e) => {
                        if (isSolid) {
                          e.currentTarget.style.transform = 'scale(1)';
                          e.currentTarget.style.boxShadow = '0 4px 14px rgba(37, 99, 235, 0.25)';
                        } else {
                          e.currentTarget.style.borderColor = 'var(--border-color)';
                          e.currentTarget.style.background = '#ffffff';
                        }
                      }}
                    >
                      Start free trial
                    </button>
                  );
                })()}

                <hr style={{ border: 'none', borderTop: '1px solid var(--border-color)', marginBottom: 28 }} />

                {/* Feature List */}
                <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 16 }}>
                  {plan.features.map((feature, i) => {
                    const isThemed = plan.name === 'Essential plan' || hoveredCard === plan.name;
                    const circleBg = isThemed ? plan.bgCheckmark : '#dbeafe';
                    const iconColor = isThemed ? plan.themeColor : '#2563eb';
                    return (
                      <li key={i} style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: 13, color: 'var(--text-dark)' }}>
                        <div style={{ width: 18, height: 18, borderRadius: '50%', background: circleBg, display: 'flex', alignItems: 'center', justifyContent: 'center', color: iconColor, flexShrink: 0, transition: 'all 0.3s' }}>
                          <svg width={10} height={10} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={3.5}>
                            <polyline points="20 6 9 17 4 12" />
                          </svg>
                        </div>
                        <span style={{ fontWeight: 550 }}>{feature}</span>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </div>
          );
        })}
      </div>

      {/* Pricing Footer text */}
      <div style={{ textAlign: 'center', position: 'relative', zIndex: 2, fontSize: 13, color: 'var(--text-muted)', display: 'flex', flexDirection: 'column', gap: 12 }}>
        <p>All plans include a 14-day free trial. No credit card required.</p>
        <p style={{ fontWeight: 600, color: 'var(--text-dark)' }}>
          Questions?{' '}
          <a href="#" style={{ color: '#2563eb', textDecoration: 'underline' }}>
            See our FAQ →
          </a>
        </p>
      </div>

      {/* Trial Dialog Modal */}
      {showModal && selectedPlan && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(15, 23, 42, 0.6)',
            backdropFilter: 'blur(4px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 100,
            padding: 20,
          }}
          onClick={() => setShowModal(false)}
        >
          <div
            className="animate-fade"
            style={{
              background: '#ffffff',
              borderRadius: 20,
              border: '1px solid var(--border-color)',
              width: '100%',
              maxWidth: 420,
              padding: 32,
              boxShadow: '0 20px 25px -5px rgba(0,0,0,0.1), 0 10px 10px -5px rgba(0,0,0,0.04)',
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 20 }}>
              <div>
                <h3 style={{ fontSize: 20, fontWeight: 800, color: 'var(--text-dark)' }}>
                  Start your free trial
                </h3>
                <span style={{ fontSize: 13, color: 'var(--text-muted)', display: 'block', marginTop: 4 }}>
                  Plan Selected: <strong style={{ color: '#2563eb' }}>{selectedPlan.name}</strong>
                </span>
              </div>
              <button
                onClick={() => setShowModal(false)}
                style={{
                  background: 'none',
                  border: 'none',
                  fontSize: 24,
                  cursor: 'pointer',
                  color: 'var(--text-muted)',
                  lineHeight: 1,
                }}
              >
                &times;
              </button>
            </div>

            {!formSubmitted ? (
              <form onSubmit={handleFormSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                  <label style={{ fontSize: 12, fontWeight: 700, color: 'var(--text-muted)' }}>YOUR NAME</label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Enter name"
                    style={{
                      width: '100%',
                      padding: '12px 14px',
                      borderRadius: 8,
                      border: '1px solid var(--border-color)',
                      outline: 'none',
                      fontSize: 14,
                    }}
                  />
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                  <label style={{ fontSize: 12, fontWeight: 700, color: 'var(--text-muted)' }}>BUSINESS EMAIL</label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="Enter business email"
                    style={{
                      width: '100%',
                      padding: '12px 14px',
                      borderRadius: 8,
                      border: '1px solid var(--border-color)',
                      outline: 'none',
                      fontSize: 14,
                    }}
                  />
                </div>

                <div style={{ display: 'flex', alignItems: 'flex-start', gap: 10, marginTop: 4 }}>
                  <input
                    type="checkbox"
                    id="agree"
                    required
                    checked={formData.agree}
                    onChange={(e) => setFormData({ ...formData, agree: e.target.checked })}
                    style={{ marginTop: 3 }}
                  />
                  <label htmlFor="agree" style={{ fontSize: 12, color: 'var(--text-muted)', lineHeight: 1.4 }}>
                    I agree to the Terms of Service and Privacy Policy. No payment details required.
                  </label>
                </div>

                <button
                  type="submit"
                  style={{
                    width: '100%',
                    padding: '14px',
                    borderRadius: 10,
                    border: 'none',
                    background: '#2563eb',
                    color: '#ffffff',
                    fontSize: 14,
                    fontWeight: 700,
                    cursor: 'pointer',
                    boxShadow: '0 4px 12px rgba(37, 99, 235, 0.2)',
                    marginTop: 10,
                  }}
                >
                  Activate 14-day trial
                </button>
              </form>
            ) : (
              <div style={{ textAlign: 'center', padding: '20px 0' }}>
                <div style={{ width: 48, height: 48, borderRadius: '50%', background: '#dcfce7', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#16a34a', margin: '0 auto 16px' }}>
                  <svg width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5}>
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                </div>
                <h4 style={{ fontSize: 16, fontWeight: 700, color: 'var(--text-dark)', marginBottom: 8 }}>
                  Trial Activated!
                </h4>
                <p style={{ fontSize: 13, color: 'var(--text-muted)', lineHeight: 1.5, marginBottom: 20 }}>
                  Thank you, <strong>{formData.name}</strong>. We have sent verification details to <strong>{formData.email}</strong>.
                </p>
                <button
                  onClick={() => setShowModal(false)}
                  style={{
                    width: '100%',
                    padding: '10px 16px',
                    borderRadius: 8,
                    border: '1px solid var(--border-color)',
                    background: '#ffffff',
                    color: 'var(--text-dark)',
                    fontSize: 13,
                    fontWeight: 600,
                    cursor: 'pointer',
                  }}
                >
                  Close
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
