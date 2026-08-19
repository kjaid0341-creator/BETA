'use client';

import React, { useState, useEffect, useRef } from 'react';
import { BREW_GUIDES } from '@/data/brewGuides';
import { BrewGuide } from '@/types';
import { Play, Pause, RotateCcw, Flame, Sparkles, Droplets, Thermometer, Clock, Scale } from 'lucide-react';

export const BrewCalculator: React.FC = () => {
  const [selectedGuide, setSelectedGuide] = useState<BrewGuide>(BREW_GUIDES[0]);
  const [coffeeGrams, setCoffeeGrams] = useState<number>(20);
  const [timerSeconds, setTimerSeconds] = useState<number>(0);
  const [isTimerRunning, setIsTimerRunning] = useState<boolean>(false);

  const timerRef = useRef<NodeJS.Timeout | null>(null);

  // Computed values
  const waterGrams = Math.round(coffeeGrams * selectedGuide.ratioValue);

  // Timer interval handling
  useEffect(() => {
    if (isTimerRunning) {
      timerRef.current = setInterval(() => {
        setTimerSeconds((s) => s + 1);
      }, 1000);
    } else if (timerRef.current) {
      clearInterval(timerRef.current);
    }

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isTimerRunning]);

  const handleResetTimer = () => {
    setIsTimerRunning(false);
    setTimerSeconds(0);
  };

  const formatTime = (totalSeconds: number) => {
    const mins = Math.floor(totalSeconds / 60);
    const secs = totalSeconds % 60;
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
  };

  // Find active step according to timer
  let cumulativeSeconds = 0;
  let activeStepIndex = 0;
  for (let i = 0; i < selectedGuide.steps.length; i++) {
    cumulativeSeconds += selectedGuide.steps[i].seconds;
    if (timerSeconds < cumulativeSeconds) {
      activeStepIndex = i;
      break;
    }
    if (i === selectedGuide.steps.length - 1) {
      activeStepIndex = i;
    }
  }

  return (
    <section id="brew-lab" style={{ padding: '100px 0', position: 'relative' }}>
      <div className="container">
        {/* Section Header */}
        <div style={{ textAlign: 'center', maxWidth: '700px', margin: '0 auto 48px' }}>
          <div className="badge-amber" style={{ marginBottom: '14px' }}>
            <Droplets size={14} />
            <span>Interactive Coffee Science Lab</span>
          </div>
          <h2 style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 700, color: '#fff', marginBottom: '16px' }}>
            Brew Ratio & Precision Timer
          </h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: '1.05rem', lineHeight: 1.6 }}>
            Dial in specialty coffee extraction at home. Adjust your coffee dose and follow our barista-timed step pours.
          </p>
        </div>

        {/* Main Interactive Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
            gap: '32px',
            alignItems: 'start',
          }}
        >
          {/* Left Panel: Method Selector & Dose Slider */}
          <div
            className="glass-panel"
            style={{
              padding: '32px',
              borderRadius: '24px',
              background: 'var(--bg-surface-elevated)',
            }}
          >
            <h3 style={{ fontSize: '1.25rem', fontWeight: 700, color: '#fff', marginBottom: '20px', fontFamily: 'var(--font-serif)' }}>
              1. Choose Extraction Method
            </h3>

            {/* Method Cards */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', marginBottom: '32px' }}>
              {BREW_GUIDES.map((guide) => {
                const isSelected = selectedGuide.id === guide.id;
                return (
                  <button
                    key={guide.id}
                    onClick={() => {
                      setSelectedGuide(guide);
                      handleResetTimer();
                    }}
                    style={{
                      padding: '16px',
                      borderRadius: '16px',
                      textAlign: 'left',
                      background: isSelected ? 'rgba(245, 158, 11, 0.18)' : 'rgba(255, 255, 255, 0.03)',
                      border: `1.5px solid ${isSelected ? 'var(--accent-amber)' : 'var(--border-subtle)'}`,
                      color: isSelected ? 'var(--accent-amber-light)' : 'var(--text-secondary)',
                      transition: 'var(--transition-fast)',
                    }}
                  >
                    <div style={{ fontWeight: 700, fontSize: '0.95rem', color: isSelected ? '#fff' : 'inherit' }}>
                      {guide.title}
                    </div>
                    <div style={{ fontSize: '0.75rem', opacity: 0.7, marginTop: '2px' }}>Ratio: {guide.ratio}</div>
                  </button>
                );
              })}
            </div>

            {/* Dose Slider */}
            <div style={{ marginBottom: '32px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                <span style={{ fontSize: '0.9rem', fontWeight: 700, color: '#fff', display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <Scale size={16} color="var(--accent-amber)" /> Ground Coffee Dose
                </span>
                <span style={{ fontSize: '1.4rem', fontWeight: 800, color: 'var(--accent-amber-light)', fontFamily: 'var(--font-serif)' }}>
                  {coffeeGrams}g
                </span>
              </div>
              <input
                type="range"
                min="12"
                max="60"
                step="1"
                value={coffeeGrams}
                onChange={(e) => setCoffeeGrams(Number(e.target.value))}
                style={{
                  width: '100%',
                  accentColor: 'var(--accent-amber)',
                  cursor: 'pointer',
                  height: '8px',
                  borderRadius: '4px',
                }}
              />
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.72rem', color: 'var(--text-muted)', marginTop: '4px' }}>
                <span>12g (1 Cup)</span>
                <span>30g (2 Cups)</span>
                <span>60g (Carafe)</span>
              </div>
            </div>

            {/* Extraction Specs Output Cards */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '12px' }}>
              <div
                style={{
                  padding: '14px',
                  borderRadius: '14px',
                  background: 'rgba(0, 0, 0, 0.4)',
                  border: '1px solid var(--border-subtle)',
                  textAlign: 'center',
                }}
              >
                <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', textTransform: 'uppercase', marginBottom: '4px' }}>
                  Water Volume
                </div>
                <div style={{ fontSize: '1.2rem', fontWeight: 800, color: 'var(--accent-amber-light)' }}>
                  {waterGrams} ml
                </div>
              </div>

              <div
                style={{
                  padding: '14px',
                  borderRadius: '14px',
                  background: 'rgba(0, 0, 0, 0.4)',
                  border: '1px solid var(--border-subtle)',
                  textAlign: 'center',
                }}
              >
                <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', textTransform: 'uppercase', marginBottom: '4px' }}>
                  Target Temp
                </div>
                <div style={{ fontSize: '1.1rem', fontWeight: 800, color: '#fff' }}>
                  {selectedGuide.temp.split('/')[0]}
                </div>
              </div>

              <div
                style={{
                  padding: '14px',
                  borderRadius: '14px',
                  background: 'rgba(0, 0, 0, 0.4)',
                  border: '1px solid var(--border-subtle)',
                  textAlign: 'center',
                }}
              >
                <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', textTransform: 'uppercase', marginBottom: '4px' }}>
                  Grind Size
                </div>
                <div style={{ fontSize: '0.85rem', fontWeight: 700, color: '#fff', marginTop: '3px' }}>
                  {selectedGuide.grind_size.split('(')[0]}
                </div>
              </div>
            </div>
          </div>

          {/* Right Panel: Interactive Barista Timer & Steps */}
          <div
            className="glass-panel"
            style={{
              padding: '32px',
              borderRadius: '24px',
              background: 'linear-gradient(145deg, rgba(28, 20, 16, 0.95) 0%, rgba(14, 10, 8, 0.98) 100%)',
              border: '1px solid var(--border-amber)',
            }}
          >
            {/* Timer Display */}
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                padding: '24px',
                borderRadius: '20px',
                background: 'rgba(0, 0, 0, 0.5)',
                border: '1px solid var(--border-amber)',
                marginBottom: '28px',
                boxShadow: isTimerRunning ? '0 0 30px rgba(245, 158, 11, 0.25)' : 'none',
              }}
            >
              <span style={{ fontSize: '0.78rem', letterSpacing: '0.12em', color: 'var(--accent-amber-light)', textTransform: 'uppercase', fontWeight: 700 }}>
                Brew Stopwatch
              </span>
              <div
                style={{
                  fontSize: '4rem',
                  fontWeight: 800,
                  fontFamily: 'var(--font-serif)',
                  color: '#fff',
                  lineHeight: 1,
                  margin: '12px 0',
                }}
              >
                {formatTime(timerSeconds)}
              </div>

              {/* Timer Controls */}
              <div style={{ display: 'flex', gap: '12px' }}>
                <button
                  onClick={() => setIsTimerRunning(!isTimerRunning)}
                  className="btn-primary"
                  style={{ padding: '10px 24px', fontSize: '0.9rem' }}
                >
                  {isTimerRunning ? <Pause size={16} /> : <Play size={16} />}
                  <span>{isTimerRunning ? 'Pause' : 'Start Timer'}</span>
                </button>
                <button
                  onClick={handleResetTimer}
                  className="btn-secondary"
                  style={{ padding: '10px 18px', fontSize: '0.9rem' }}
                >
                  <RotateCcw size={16} />
                  <span>Reset</span>
                </button>
              </div>
            </div>

            {/* Pour Step Guidance */}
            <h4 style={{ fontSize: '1rem', color: '#fff', marginBottom: '16px', fontWeight: 700 }}>
              Guided Extraction Timeline
            </h4>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              {selectedGuide.steps.map((step, idx) => {
                const isActive = idx === activeStepIndex && (isTimerRunning || timerSeconds > 0);
                return (
                  <div
                    key={idx}
                    style={{
                      padding: '14px 16px',
                      borderRadius: '14px',
                      background: isActive ? 'rgba(245, 158, 11, 0.15)' : 'rgba(255, 255, 255, 0.03)',
                      border: `1px solid ${isActive ? 'var(--accent-amber)' : 'var(--border-subtle)'}`,
                      transition: 'all 0.2s ease',
                    }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '4px' }}>
                      <span style={{ fontWeight: 700, fontSize: '0.88rem', color: isActive ? 'var(--accent-amber-light)' : '#fff' }}>
                        {step.title}
                      </span>
                      <span className="badge-tag" style={{ background: isActive ? 'var(--accent-amber)' : 'rgba(0,0,0,0.5)', color: isActive ? '#0c0a09' : 'inherit' }}>
                        {step.time}
                      </span>
                    </div>
                    <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.45 }}>
                      {step.instruction}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
