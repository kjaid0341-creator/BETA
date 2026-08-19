'use client';

import React, { useState } from 'react';
import { MapPin, Flame, Globe2, Compass, ShieldCheck, HeartHandshake } from 'lucide-react';

export const StorySection: React.FC = () => {
  const [activeOrigin, setActiveOrigin] = useState(0);

  const origins = [
    {
      country: 'Yirgacheffe, Ethiopia',
      elevation: '2,100m',
      varietal: 'Indigenous Heirloom',
      process: 'Raised African Bed Natural',
      story: 'Sourced directly from multi-generational family smallholders in Gedeo Zone. The high altitude and nutrient-dense volcanic soil impart legendary aromatic jasmine florality and wild berry sweetness.',
      image: 'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=800&q=80',
    },
    {
      country: 'Huila & Caldas, Colombia',
      elevation: '1,950m',
      varietal: 'Pink Bourbon & Caturra',
      process: 'Thermal Shock Extended Washed',
      story: 'Partnered with pioneer farmers producing rare Pink Bourbon mutations. Controlled anaerobic cold fermentation unlocks explosive tropical papaya, guava, and silky brown sugar clarity.',
      image: 'https://images.unsplash.com/photo-1518832553480-cd0e625ed3e6?auto=format&fit=crop&w=800&q=80',
    },
    {
      country: 'Huehuetenango, Guatemala',
      elevation: '1,800m',
      varietal: 'Bourbon & Typica',
      process: 'Glacier Stream Washed',
      story: 'Nestled in the microclimates of the Cuchumatanes mountain range. Shielded from frost by warm winds from the Mexican plains, producing incredible body with milk chocolate and sweet tangerine acidity.',
      image: 'https://images.unsplash.com/photo-1447933601403-0c6688de566e?auto=format&fit=crop&w=800&q=80',
    },
  ];

  return (
    <section id="story" style={{ padding: '100px 0', position: 'relative' }}>
      <div className="container">
        {/* Header */}
        <div style={{ textAlign: 'center', maxWidth: '720px', margin: '0 auto 48px' }}>
          <div className="badge-amber" style={{ marginBottom: '14px' }}>
            <Globe2 size={14} />
            <span>Farm to Roaster Terroir</span>
          </div>
          <h2 style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 700, color: '#fff', marginBottom: '16px' }}>
            Direct Relationships at High Altitudes
          </h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: '1.05rem', lineHeight: 1.6 }}>
            We pay 150%+ above Fair Trade minimums directly to agronomy partners to ensure ethical living wages and sustainable organic farming.
          </p>
        </div>

        {/* Origin Showcase Card */}
        <div
          className="glass-panel"
          style={{
            borderRadius: '28px',
            overflow: 'hidden',
            background: 'var(--bg-surface-elevated)',
            border: '1px solid var(--border-amber)',
            boxShadow: '0 20px 50px rgba(0,0,0,0.6)',
          }}
        >
          {/* Origin Tabs */}
          <div
            style={{
              display: 'flex',
              borderBottom: '1px solid rgba(255,255,255,0.08)',
              overflowX: 'auto',
              background: 'rgba(0,0,0,0.3)',
            }}
          >
            {origins.map((orig, idx) => (
              <button
                key={idx}
                onClick={() => setActiveOrigin(idx)}
                style={{
                  flex: 1,
                  padding: '20px 24px',
                  textAlign: 'center',
                  minWidth: '200px',
                  background: activeOrigin === idx ? 'rgba(245, 158, 11, 0.12)' : 'transparent',
                  borderBottom: `3px solid ${activeOrigin === idx ? 'var(--accent-amber)' : 'transparent'}`,
                  color: activeOrigin === idx ? 'var(--accent-amber-light)' : 'var(--text-secondary)',
                  fontWeight: 700,
                  fontSize: '0.95rem',
                  transition: 'var(--transition-fast)',
                }}
              >
                📍 {orig.country.split(',')[0]}
              </button>
            ))}
          </div>

          {/* Active Origin Content */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
              gap: '32px',
              padding: '36px',
              alignItems: 'center',
            }}
          >
            <div>
              <div className="badge-amber" style={{ fontSize: '0.75rem', marginBottom: '12px' }}>
                <Compass size={13} /> Terroir Profile
              </div>
              <h3 style={{ fontSize: '1.8rem', fontWeight: 700, color: '#fff', fontFamily: 'var(--font-serif)', marginBottom: '16px' }}>
                {origins[activeOrigin].country}
              </h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '1rem', lineHeight: 1.7, marginBottom: '24px' }}>
                {origins[activeOrigin].story}
              </p>

              {/* Specs Pills */}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                <div style={{ padding: '12px', background: 'rgba(255,255,255,0.03)', borderRadius: '12px', border: '1px solid var(--border-subtle)' }}>
                  <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Elevation</div>
                  <div style={{ fontWeight: 700, color: 'var(--accent-amber-light)' }}>{origins[activeOrigin].elevation}</div>
                </div>
                <div style={{ padding: '12px', background: 'rgba(255,255,255,0.03)', borderRadius: '12px', border: '1px solid var(--border-subtle)' }}>
                  <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Varietal</div>
                  <div style={{ fontWeight: 700, color: '#fff' }}>{origins[activeOrigin].varietal}</div>
                </div>
                <div style={{ padding: '12px', background: 'rgba(255,255,255,0.03)', borderRadius: '12px', border: '1px solid var(--border-subtle)', gridColumn: 'span 2' }}>
                  <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Fermentation & Drying</div>
                  <div style={{ fontWeight: 700, color: '#fff' }}>{origins[activeOrigin].process}</div>
                </div>
              </div>
            </div>

            {/* Origin Image */}
            <div style={{ height: '340px', borderRadius: '20px', overflow: 'hidden', position: 'relative' }}>
              <img
                src={origins[activeOrigin].image}
                alt={origins[activeOrigin].country}
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              />
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  background: 'linear-gradient(180deg, rgba(0,0,0,0) 60%, rgba(10,8,6,0.85) 100%)',
                }}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
