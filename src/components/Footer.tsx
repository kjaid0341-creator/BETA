'use client';

import React, { useState } from 'react';
import { dbService } from '@/lib/dbService';
import { Flame, Mail, Send, CheckCircle2, MapPin, Phone, Clock, Globe, Share2, Compass } from 'lucide-react';

export const Footer: React.FC = () => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [discountCode, setDiscountCode] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !email.includes('@')) return;

    setIsSubmitting(true);
    try {
      const res = await dbService.subscribeNewsletter(email);
      setDiscountCode(res.discountCode);
      setSubscribed(true);
      setEmail('');
    } catch (err) {
      console.error('Newsletter error:', err);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <footer
      style={{
        background: 'linear-gradient(180deg, #0d0a08 0%, #060504 100%)',
        borderTop: '1px solid var(--border-amber)',
        padding: '80px 0 40px',
        position: 'relative',
      }}
    >
      <div className="container">
        {/* Newsletter Callout Banner */}
        <div
          className="glass-panel"
          style={{
            padding: '36px',
            borderRadius: '24px',
            background: 'linear-gradient(135deg, rgba(35, 25, 20, 0.95) 0%, rgba(18, 14, 11, 0.98) 100%)',
            border: '1px solid var(--border-amber)',
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '24px',
            marginBottom: '64px',
            boxShadow: '0 16px 40px rgba(0,0,0,0.5)',
          }}
        >
          <div style={{ maxWidth: '480px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
              <Flame size={18} color="var(--accent-amber)" />
              <span style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--accent-amber-light)', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
                The Roaster’s Dispatch
              </span>
            </div>
            <h3 style={{ fontSize: '1.5rem', fontWeight: 700, color: '#fff', fontFamily: 'var(--font-serif)', marginBottom: '8px' }}>
              Receive 15% Off Your First Order
            </h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.88rem', lineHeight: 1.5 }}>
              Subscribe for exclusive access to rare micro-lot releases, private cupping invitations, and barista brewing tips.
            </p>
          </div>

          <div style={{ minWidth: '320px', flex: '1 1 320px', maxWidth: '440px' }}>
            {subscribed ? (
              <div
                style={{
                  padding: '14px 18px',
                  borderRadius: '16px',
                  background: 'rgba(16, 185, 129, 0.15)',
                  border: '1px solid rgba(16, 185, 129, 0.4)',
                  color: '#34d399',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '10px',
                  fontSize: '0.9rem',
                }}
              >
                <CheckCircle2 size={20} />
                <div>
                  <div style={{ fontWeight: 700 }}>Welcome to the Ember Circle!</div>
                  <div style={{ fontSize: '0.78rem' }}>Use code <strong style={{ color: '#fff' }}>{discountCode}</strong> at checkout for 15% off.</div>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} style={{ display: 'flex', gap: '8px' }}>
                <input
                  required
                  type="email"
                  placeholder="Enter your email address..."
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  style={{
                    flex: 1,
                    padding: '12px 18px',
                    borderRadius: 'var(--radius-full)',
                    background: 'rgba(0, 0, 0, 0.5)',
                    border: '1px solid var(--border-amber)',
                    color: '#fff',
                    fontSize: '0.9rem',
                    outline: 'none',
                  }}
                />
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="btn-primary"
                  style={{ padding: '12px 22px', fontSize: '0.9rem' }}
                >
                  <Send size={15} />
                  <span>Join</span>
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Main Footer Links & Info */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
            gap: '40px',
            marginBottom: '60px',
          }}
        >
          {/* Brand Col */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '16px' }}>
              <div
                style={{
                  width: '36px',
                  height: '36px',
                  borderRadius: '10px',
                  background: 'linear-gradient(135deg, #f59e0b 0%, #b45309 100%)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#0c0a09',
                }}
              >
                <Flame size={20} />
              </div>
              <span style={{ fontFamily: 'var(--font-serif)', fontSize: '1.25rem', fontWeight: 700, color: '#fff' }}>
                EMBER <span style={{ color: 'var(--accent-amber)' }}>&</span> BEAN
              </span>
            </div>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', lineHeight: 1.6, marginBottom: '20px' }}>
              Dedicated to the alchemy of small-batch roasting and precision brewing. Single-origin specialty coffee sourced directly with integrity.
            </p>
            <div style={{ display: 'flex', gap: '12px', color: 'var(--text-secondary)' }}>
              <a href="#" style={{ padding: '8px', background: 'rgba(255,255,255,0.05)', borderRadius: '50%', color: 'var(--accent-amber-light)' }}>
                <Globe size={18} />
              </a>
              <a href="#" style={{ padding: '8px', background: 'rgba(255,255,255,0.05)', borderRadius: '50%', color: 'var(--accent-amber-light)' }}>
                <Share2 size={18} />
              </a>
              <a href="#" style={{ padding: '8px', background: 'rgba(255,255,255,0.05)', borderRadius: '50%', color: 'var(--accent-amber-light)' }}>
                <Compass size={18} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 style={{ fontSize: '1rem', fontWeight: 700, color: '#fff', marginBottom: '18px', fontFamily: 'var(--font-serif)' }}>
              Navigation
            </h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
              <a href="#menu">Signature Menu & Order</a>
              <a href="#brew-lab">Interactive Brew Science</a>
              <a href="#quiz">Taste Matcher Quiz</a>
              <a href="#reservations">Table Reservations</a>
              <a href="#story">Direct-Trade Origins</a>
              <a href="#reviews">Customer Testimonials</a>
            </div>
          </div>

          {/* Hours of Operation */}
          <div>
            <h4 style={{ fontSize: '1rem', fontWeight: 700, color: '#fff', marginBottom: '18px', fontFamily: 'var(--font-serif)' }}>
              Roastery Hours
            </h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span>Monday – Friday:</span>
                <span style={{ color: '#fff', fontWeight: 600 }}>6:30 AM – 7:00 PM</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span>Saturday – Sunday:</span>
                <span style={{ color: '#fff', fontWeight: 600 }}>7:00 AM – 8:00 PM</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span>Live Roasting Sessions:</span>
                <span style={{ color: 'var(--accent-amber-light)', fontWeight: 600 }}>Tues & Thurs 10 AM</span>
              </div>
            </div>
          </div>

          {/* Location & Contact */}
          <div>
            <h4 style={{ fontSize: '1rem', fontWeight: 700, color: '#fff', marginBottom: '18px', fontFamily: 'var(--font-serif)' }}>
              Visit Us
            </h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
              <div style={{ display: 'flex', gap: '10px', alignItems: 'flex-start' }}>
                <MapPin size={16} color="var(--accent-amber)" style={{ marginTop: '3px' }} />
                <span>108 Artisan Alley, Historic Crafts District, SF</span>
              </div>
              <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
                <Phone size={16} color="var(--accent-amber)" />
                <span>(415) 555-ROAST</span>
              </div>
              <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
                <Mail size={16} color="var(--accent-amber)" />
                <span>hello@emberandbeancoffee.com</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom copyright */}
        <div
          style={{
            borderTop: '1px solid rgba(255, 255, 255, 0.08)',
            paddingTop: '28px',
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: '16px',
            fontSize: '0.8rem',
            color: 'var(--text-muted)',
          }}
        >
          <div>© 2026 Ember & Bean Artisanal Roastery. Powered by Next.js & Supabase.</div>
          <div style={{ display: 'flex', gap: '18px' }}>
            <a href="#">Privacy Policy</a>
            <a href="#">Terms of Service</a>
            <a href="#">Wholesale Inquiries</a>
          </div>
        </div>
      </div>
    </footer>
  );
};
