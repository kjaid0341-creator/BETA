'use client';

import React from 'react';
import { ArrowRight, Flame, Sparkles, Award, MapPin, Coffee } from 'lucide-react';

export const Hero: React.FC = () => {
  return (
    <section
      style={{
        position: 'relative',
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        paddingTop: '120px',
        paddingBottom: '80px',
        overflow: 'hidden',
        background: 'radial-gradient(ellipse at 50% 20%, rgba(245, 158, 11, 0.12) 0%, rgba(10, 8, 6, 0.98) 75%)',
      }}
    >
      {/* Subtle Background Glow Circles */}
      <div
        style={{
          position: 'absolute',
          top: '15%',
          left: '10%',
          width: '450px',
          height: '450px',
          background: 'radial-gradient(circle, rgba(217, 119, 6, 0.15) 0%, rgba(0,0,0,0) 70%)',
          filter: 'blur(60px)',
          pointerEvents: 'none',
        }}
      />
      <div
        style={{
          position: 'absolute',
          bottom: '10%',
          right: '5%',
          width: '500px',
          height: '500px',
          background: 'radial-gradient(circle, rgba(245, 158, 11, 0.1) 0%, rgba(0,0,0,0) 70%)',
          filter: 'blur(70px)',
          pointerEvents: 'none',
        }}
      />

      <div className="container" style={{ position: 'relative', zIndex: 2 }}>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
            gap: '48px',
            alignItems: 'center',
          }}
        >
          {/* Left Column: Hero Content */}
          <div style={{ maxWidth: '640px' }}>
            {/* Top Pill */}
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                padding: '6px 14px',
                borderRadius: 'var(--radius-full)',
                background: 'rgba(245, 158, 11, 0.12)',
                border: '1px solid rgba(245, 158, 11, 0.35)',
                color: 'var(--accent-amber-light)',
                fontSize: '0.82rem',
                fontWeight: 700,
                letterSpacing: '0.08em',
                textTransform: 'uppercase',
                marginBottom: '20px',
              }}
            >
              <Flame size={15} color="var(--accent-amber)" />
              <span>Small-Batch Cast-Iron Roastery & Espresso Bar</span>
            </div>

            {/* Main Headline */}
            <h1
              style={{
                fontSize: 'clamp(2.5rem, 5vw, 4.2rem)',
                lineHeight: 1.12,
                fontWeight: 700,
                marginBottom: '22px',
                color: '#fff',
              }}
            >
              Where Fire Meets <br />
              <span
                style={{
                  background: 'linear-gradient(135deg, #fbbf24 0%, #d97706 70%, #b45309 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                }}
              >
                Artisanal Alchemy.
              </span>
            </h1>

            {/* Description */}
            <p
              style={{
                fontSize: '1.12rem',
                lineHeight: 1.7,
                color: 'var(--text-secondary)',
                marginBottom: '36px',
                maxWidth: '540px',
              }}
            >
              Single-origin micro-lots roasted within 48 hours. Precision espresso, slow-dripped Kyoto cold brews, and buttery pastries baked at dawn.
            </p>

            {/* CTA Buttons */}
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '16px', marginBottom: '44px' }}>
              <a href="#menu" className="btn-primary" style={{ padding: '14px 32px', fontSize: '1rem' }}>
                <span>Order Ahead / Explore Menu</span>
                <ArrowRight size={18} />
              </a>
              <a href="#brew-lab" className="btn-secondary" style={{ padding: '14px 26px', fontSize: '0.95rem' }}>
                <Coffee size={18} />
                <span>Interactive Brew Lab</span>
              </a>
            </div>

            {/* Key Trust Signals */}
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(3, 1fr)',
                gap: '16px',
                paddingTop: '28px',
                borderTop: '1px solid rgba(255, 255, 255, 0.08)',
              }}
            >
              <div>
                <div style={{ fontSize: '1.6rem', fontWeight: 800, color: 'var(--accent-amber-light)', fontFamily: 'var(--font-serif)' }}>
                  100%
                </div>
                <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                  Direct-Trade Beans
                </div>
              </div>
              <div>
                <div style={{ fontSize: '1.6rem', fontWeight: 800, color: 'var(--accent-amber-light)', fontFamily: 'var(--font-serif)' }}>
                  4.95 ★
                </div>
                <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                  Specialty Q-Grade
                </div>
              </div>
              <div>
                <div style={{ fontSize: '1.6rem', fontWeight: 800, color: 'var(--accent-amber-light)', fontFamily: 'var(--font-serif)' }}>
                  48 Hrs
                </div>
                <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                  Freshness Guarantee
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Visual Showcase Card */}
          <div style={{ position: 'relative', display: 'flex', justifyContent: 'center' }}>
            <div
              className="glass-panel"
              style={{
                position: 'relative',
                borderRadius: '28px',
                padding: '16px',
                background: 'linear-gradient(145deg, rgba(30, 23, 19, 0.85) 0%, rgba(16, 12, 10, 0.95) 100%)',
                border: '1px solid rgba(245, 158, 11, 0.3)',
                boxShadow: '0 25px 60px rgba(0, 0, 0, 0.7), var(--glow-amber)',
                maxWidth: '480px',
                width: '100%',
              }}
            >
              {/* Coffee Hero Image */}
              <div
                style={{
                  position: 'relative',
                  borderRadius: '20px',
                  overflow: 'hidden',
                  height: '400px',
                }}
              >
                <img
                  src="https://images.unsplash.com/photo-1511920170033-f8396924c348?auto=format&fit=crop&w=1000&q=85"
                  alt="Artisanal Latte Art & Espresso Machine"
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    transform: 'scale(1.02)',
                  }}
                />
                <div
                  style={{
                    position: 'absolute',
                    inset: 0,
                    background: 'linear-gradient(180deg, rgba(0,0,0,0) 50%, rgba(10, 8, 6, 0.95) 100%)',
                  }}
                />

                {/* Steam simulation element */}
                <div className="steam-element" style={{ top: '35%', left: '50%' }} />
                <div className="steam-element" style={{ top: '32%', left: '46%', animationDelay: '1.2s' }} />

                {/* Floating Badge: Roast of the day */}
                <div
                  style={{
                    position: 'absolute',
                    bottom: '20px',
                    left: '20px',
                    right: '20px',
                    background: 'rgba(18, 14, 11, 0.88)',
                    backdropFilter: 'blur(12px)',
                    border: '1px solid rgba(245, 158, 11, 0.4)',
                    borderRadius: '16px',
                    padding: '16px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                  }}
                >
                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '3px' }}>
                      <Sparkles size={14} color="var(--accent-amber)" />
                      <span style={{ fontSize: '0.72rem', textTransform: 'uppercase', color: 'var(--accent-amber-light)', fontWeight: 700 }}>
                        Roast of the Day
                      </span>
                    </div>
                    <div style={{ fontWeight: 700, fontSize: '1rem', color: '#fff', fontFamily: 'var(--font-serif)' }}>
                      Ethiopia Gesha Bench Maji
                    </div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Notes: Jasmine, White Peach, Bergamot</div>
                  </div>
                  <a
                    href="#menu"
                    style={{
                      background: 'var(--accent-amber)',
                      color: '#0c0a09',
                      borderRadius: '50%',
                      width: '40px',
                      height: '40px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontWeight: 700,
                      boxShadow: '0 4px 12px rgba(245, 158, 11, 0.4)',
                    }}
                  >
                    →
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
