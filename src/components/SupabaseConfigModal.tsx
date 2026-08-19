'use client';

import React, { useState, useEffect } from 'react';
import { isSupabaseConfigured } from '@/lib/supabaseClient';
import { X, Database, Check, Copy, ExternalLink, Sparkles, Key, Globe } from 'lucide-react';

interface SupabaseConfigModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const SupabaseConfigModal: React.FC<SupabaseConfigModalProps> = ({ isOpen, onClose }) => {
  const [url, setUrl] = useState('');
  const [key, setKey] = useState('');
  const [isCopied, setIsCopied] = useState(false);
  const [isSaved, setIsSaved] = useState(false);
  const [isConnected, setIsConnected] = useState(false);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const savedUrl = localStorage.getItem('ember_supabase_url') || process.env.NEXT_PUBLIC_SUPABASE_URL || '';
      const savedKey = localStorage.getItem('ember_supabase_key') || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '';
      setUrl(savedUrl);
      setKey(savedKey);
      setIsConnected(isSupabaseConfigured());
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const handleSaveCredentials = (e: React.FormEvent) => {
    e.preventDefault();
    if (typeof window !== 'undefined') {
      if (url.trim() && key.trim()) {
        localStorage.setItem('ember_supabase_url', url.trim());
        localStorage.setItem('ember_supabase_key', key.trim());
        setIsSaved(true);
        setTimeout(() => {
          window.location.reload();
        }, 800);
      }
    }
  };

  const handleClearCredentials = () => {
    if (typeof window !== 'undefined') {
      localStorage.removeItem('ember_supabase_url');
      localStorage.removeItem('ember_supabase_key');
      setUrl('');
      setKey('');
      setIsSaved(true);
      setTimeout(() => {
        window.location.reload();
      }, 500);
    }
  };

  const handleCopySchemaNotice = () => {
    const schemaSnippet = `-- Copy this into Supabase SQL Editor:
-- Find the full schema at /supabase/schema.sql
-- Tables created: categories, products, orders, order_items, reservations, reviews, newsletter_subscribers`;
    navigator.clipboard.writeText(schemaSnippet);
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2000);
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div
        className="glass-panel animate-slide-up"
        onClick={(e) => e.stopPropagation()}
        style={{
          width: '100%',
          maxWidth: '620px',
          borderRadius: '24px',
          background: 'var(--bg-surface-elevated)',
          border: '1px solid var(--border-amber)',
          boxShadow: '0 25px 60px rgba(0, 0, 0, 0.8), var(--glow-amber)',
          padding: '32px',
          position: 'relative',
        }}
      >
        {/* Close button */}
        <button
          onClick={onClose}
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

        {/* Header */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '20px' }}>
          <div
            style={{
              width: '42px',
              height: '42px',
              borderRadius: '12px',
              background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#fff',
            }}
          >
            <Database size={22} />
          </div>
          <div>
            <h2 style={{ fontSize: '1.4rem', fontWeight: 700, color: '#fff', fontFamily: 'var(--font-serif)' }}>
              Supabase Backend Setup
            </h2>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginTop: '2px' }}>
              <span
                style={{
                  display: 'inline-block',
                  width: '8px',
                  height: '8px',
                  borderRadius: '50%',
                  background: isConnected ? '#10b981' : '#f59e0b',
                }}
              />
              <span style={{ fontSize: '0.78rem', color: isConnected ? '#34d399' : 'var(--accent-amber-light)', fontWeight: 600 }}>
                {isConnected ? 'Connected to Live Supabase' : 'Offline / Demo Mode Active (with local persistence)'}
              </span>
            </div>
          </div>
        </div>

        <p style={{ color: 'var(--text-secondary)', fontSize: '0.88rem', lineHeight: 1.6, marginBottom: '24px' }}>
          This coffee shop app is fully architected for <strong>Supabase</strong> with real-time orders, reservations, reviews, and catalog tables. You can link your project by providing credentials below or editing <code style={{ color: 'var(--accent-amber-light)' }}>.env.local</code>.
        </p>

        {/* Quick Credentials Form */}
        <form onSubmit={handleSaveCredentials} style={{ display: 'flex', flexDirection: 'column', gap: '14px', marginBottom: '24px' }}>
          <div>
            <label style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: '6px', fontWeight: 700 }}>
              <Globe size={14} color="var(--accent-amber)" /> Supabase Project URL
            </label>
            <input
              type="text"
              placeholder="https://xyzcompany.supabase.co"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              style={inputStyle}
            />
          </div>

          <div>
            <label style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: '6px', fontWeight: 700 }}>
              <Key size={14} color="var(--accent-amber)" /> Supabase Anon / Public API Key
            </label>
            <input
              type="password"
              placeholder="eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
              value={key}
              onChange={(e) => setKey(e.target.value)}
              style={inputStyle}
            />
          </div>

          <div style={{ display: 'flex', gap: '10px', marginTop: '6px' }}>
            <button
              type="submit"
              className="btn-primary"
              style={{ flex: 1, padding: '10px', fontSize: '0.9rem' }}
            >
              {isSaved ? 'Saving & Refreshing...' : 'Connect Live Supabase'}
            </button>
            {url && (
              <button
                type="button"
                onClick={handleClearCredentials}
                style={{
                  padding: '10px 16px',
                  borderRadius: 'var(--radius-full)',
                  background: 'rgba(239, 68, 68, 0.15)',
                  border: '1px solid rgba(239, 68, 68, 0.3)',
                  color: '#f87171',
                  fontSize: '0.82rem',
                  fontWeight: 600,
                }}
              >
                Clear & Reset
              </button>
            )}
          </div>
        </form>

        {/* Database Schema Reference */}
        <div
          style={{
            background: 'rgba(0,0,0,0.4)',
            border: '1px solid var(--border-subtle)',
            borderRadius: '16px',
            padding: '16px',
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
            <span style={{ fontSize: '0.82rem', fontWeight: 700, color: '#fff' }}>Database Migration SQL</span>
            <button
              onClick={handleCopySchemaNotice}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '5px',
                fontSize: '0.75rem',
                color: 'var(--accent-amber-light)',
                background: 'rgba(245, 158, 11, 0.1)',
                padding: '4px 10px',
                borderRadius: 'var(--radius-sm)',
              }}
            >
              {isCopied ? <Check size={12} /> : <Copy size={12} />}
              <span>{isCopied ? 'Copied' : 'schema.sql location'}</span>
            </button>
          </div>
          <p style={{ fontSize: '0.78rem', color: 'var(--text-muted)', lineHeight: 1.5 }}>
            The complete PostgreSQL migration script with all 7 tables and security rules is generated at <code style={{ color: 'var(--accent-amber-light)' }}>/supabase/schema.sql</code>.
          </p>
        </div>
      </div>
    </div>
  );
};

const inputStyle: React.CSSProperties = {
  width: '100%',
  padding: '10px 14px',
  borderRadius: 'var(--radius-sm)',
  background: 'rgba(0, 0, 0, 0.4)',
  border: '1px solid var(--border-amber)',
  color: '#fff',
  fontSize: '0.85rem',
  outline: 'none',
};
