'use client';

import React, { useState, useEffect } from 'react';
import { useCart } from '@/context/CartContext';
import { X, Clock, CheckCircle2, Coffee, Flame, Sparkles, MapPin, AlertCircle } from 'lucide-react';

export const OrderTrackerModal: React.FC = () => {
  const { isOrderTrackerOpen, closeOrderTracker, activeOrder, setActiveOrder } = useCart();
  const [minutesRemaining, setMinutesRemaining] = useState<number>(12);
  const [secondsRemaining, setSecondsRemaining] = useState<number>(0);

  useEffect(() => {
    if (!isOrderTrackerOpen) return;

    const timer = setInterval(() => {
      setSecondsRemaining((prevSec) => {
        if (prevSec > 0) return prevSec - 1;
        setMinutesRemaining((prevMin) => (prevMin > 0 ? prevMin - 1 : 0));
        return 59;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [isOrderTrackerOpen]);

  if (!isOrderTrackerOpen || !activeOrder) return null;

  const steps = [
    { key: 'pending', title: 'Order Received', desc: 'Sent to espresso bar ticket queue', icon: <CheckCircle2 size={18} /> },
    { key: 'brewing', title: 'Barista Handcrafting', desc: 'Grinding beans & pulling shots', icon: <Flame size={18} /> },
    { key: 'ready', title: activeOrder.order_type === 'delivery' ? 'Out for Delivery' : 'Ready at Pickup Bar', desc: activeOrder.order_type === 'delivery' ? 'Courier en route' : 'Collect at counter with order code', icon: <Coffee size={18} /> },
  ];

  // Helper to advance status for demo testing
  const advanceStatus = () => {
    let nextStatus: 'pending' | 'brewing' | 'ready' | 'completed' = 'brewing';
    if (activeOrder.status === 'pending') nextStatus = 'brewing';
    else if (activeOrder.status === 'brewing') nextStatus = 'ready';
    else if (activeOrder.status === 'ready') nextStatus = 'completed';

    const updated = { ...activeOrder, status: nextStatus };
    setActiveOrder(updated);
  };

  const getStepIndex = (status: string) => {
    if (status === 'pending') return 0;
    if (status === 'brewing') return 1;
    if (status === 'ready' || status === 'completed') return 2;
    return 1;
  };

  const currentStepIdx = getStepIndex(activeOrder.status);

  return (
    <div className="modal-overlay" onClick={closeOrderTracker}>
      <div
        className="glass-panel animate-slide-up"
        onClick={(e) => e.stopPropagation()}
        style={{
          width: '100%',
          maxWidth: '560px',
          borderRadius: '24px',
          background: 'var(--bg-surface-elevated)',
          border: '1px solid var(--border-amber)',
          boxShadow: '0 25px 60px rgba(0, 0, 0, 0.8), var(--glow-amber)',
          padding: '28px',
          position: 'relative',
        }}
      >
        {/* Close Button */}
        <button
          onClick={closeOrderTracker}
          style={{
            position: 'absolute',
            top: '18px',
            right: '18px',
            width: '36px',
            height: '36px',
            borderRadius: '50%',
            background: 'rgba(255, 255, 255, 0.05)',
            color: '#fff',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <X size={18} />
        </button>

        {/* Header Badge & Title */}
        <div style={{ textAlign: 'center', marginBottom: '24px' }}>
          <div className="badge-amber" style={{ marginBottom: '10px' }}>
            <Sparkles size={13} />
            <span>Live Order Status</span>
          </div>
          <h2 style={{ fontSize: '1.6rem', fontWeight: 700, color: '#fff', fontFamily: 'var(--font-serif)', marginBottom: '4px' }}>
            Order #{activeOrder.order_number}
          </h2>
          <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
            Placed by {activeOrder.customer_name} • {activeOrder.order_type.toUpperCase()}
          </p>
        </div>

        {/* Countdown Banner */}
        <div
          style={{
            background: 'linear-gradient(135deg, rgba(245, 158, 11, 0.15) 0%, rgba(180, 83, 9, 0.25) 100%)',
            border: '1px solid var(--border-amber)',
            borderRadius: '18px',
            padding: '20px',
            textAlign: 'center',
            marginBottom: '28px',
          }}
        >
          <div style={{ fontSize: '0.78rem', textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--accent-amber-light)', fontWeight: 700, marginBottom: '6px' }}>
            Estimated Completion
          </div>
          <div style={{ fontSize: '2.5rem', fontWeight: 800, fontFamily: 'var(--font-serif)', color: '#fff', lineHeight: 1 }}>
            {activeOrder.status === 'ready' || activeOrder.status === 'completed'
              ? 'READY NOW'
              : `${String(minutesRemaining).padStart(2, '0')}:${String(secondsRemaining).padStart(2, '0')}`}
          </div>
          <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', marginTop: '6px' }}>
            {activeOrder.pickup_time || (activeOrder.order_type === 'delivery' ? activeOrder.delivery_address : 'Cafe Counter')}
          </div>
        </div>

        {/* Status Stepper */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', marginBottom: '28px', position: 'relative' }}>
          {steps.map((step, idx) => {
            const isCompleted = idx < currentStepIdx;
            const isCurrent = idx === currentStepIdx;
            return (
              <div key={step.key} style={{ display: 'flex', alignItems: 'flex-start', gap: '14px', position: 'relative' }}>
                {/* Step Circle */}
                <div
                  style={{
                    width: '36px',
                    height: '36px',
                    borderRadius: '50%',
                    background: isCompleted || isCurrent ? 'var(--accent-amber)' : 'rgba(255, 255, 255, 0.08)',
                    color: isCompleted || isCurrent ? '#0c0a09' : 'var(--text-muted)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontWeight: 800,
                    boxShadow: isCurrent ? '0 0 16px rgba(245, 158, 11, 0.5)' : 'none',
                    zIndex: 2,
                  }}
                >
                  {step.icon}
                </div>

                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: 700, fontSize: '0.95rem', color: isCurrent ? 'var(--accent-amber-light)' : '#fff' }}>
                    {step.title}
                  </div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>{step.desc}</div>
                </div>

                {isCurrent && (
                  <span className="badge-amber" style={{ fontSize: '0.68rem', padding: '2px 8px' }}>
                    In Progress
                  </span>
                )}
              </div>
            );
          })}
        </div>

        {/* Ordered Items Summary */}
        {activeOrder.items && activeOrder.items.length > 0 && (
          <div
            style={{
              padding: '16px',
              borderRadius: '14px',
              background: 'rgba(0, 0, 0, 0.3)',
              border: '1px solid var(--border-subtle)',
              marginBottom: '20px',
            }}
          >
            <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', textTransform: 'uppercase', marginBottom: '8px', fontWeight: 700 }}>
              Order Items ({activeOrder.items.length})
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
              {activeOrder.items.map((item, i) => (
                <div key={i} style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem' }}>
                  <span>
                    {item.quantity}x {item.product_name} <span style={{ color: 'var(--text-muted)' }}>({item.size})</span>
                  </span>
                  <span style={{ fontWeight: 700, color: 'var(--accent-amber-light)' }}>${item.item_total.toFixed(2)}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Test Simulator Action */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '10px' }}>
          <button
            onClick={advanceStatus}
            style={{
              padding: '8px 14px',
              borderRadius: 'var(--radius-sm)',
              background: 'rgba(255, 255, 255, 0.06)',
              border: '1px solid var(--border-subtle)',
              color: 'var(--text-secondary)',
              fontSize: '0.75rem',
              fontWeight: 600,
            }}
          >
            ⚡ Simulate Next Barista Step
          </button>

          <button onClick={closeOrderTracker} className="btn-primary" style={{ padding: '10px 20px', fontSize: '0.88rem' }}>
            Done
          </button>
        </div>
      </div>
    </div>
  );
};
