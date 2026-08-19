'use client';

import React, { useState } from 'react';
import { INITIAL_PRODUCTS } from '@/data/mockData';
import { Product } from '@/types';
import { useCart } from '@/context/CartContext';
import { Sparkles, ArrowRight, RotateCcw, Flame, Check, Coffee } from 'lucide-react';

export const CoffeeQuiz: React.FC = () => {
  const { openProductModal } = useCart();

  const [step, setStep] = useState<number>(0);
  const [answers, setAnswers] = useState<{ [key: number]: number }>({});
  const [recommendedProduct, setRecommendedProduct] = useState<Product | null>(null);

  const questions = [
    {
      title: 'How do you usually enjoy your coffee?',
      options: [
        { label: 'Black, crisp & nuanced', desc: 'I love tasting single-origin terroir', matchSlug: 'ethiopia-gesha-village-v60' },
        { label: 'With silky steamed milk', desc: 'Flat whites, cortados, and lattes', matchSlug: 'smoked-vanilla-ember-cortado' },
        { label: 'Chilled over crystal ice', desc: 'Slow-drip, nitro, and cascara foams', matchSlug: 'cascara-cloud-nitro-cold-brew' },
      ],
    },
    {
      title: 'What flavor notes make you happiest?',
      options: [
        { label: 'Floral, Peach & Bergamot', desc: 'Delicate, tea-like, and vibrant acidity', matchSlug: 'ethiopia-gesha-village-v60' },
        { label: 'Dark Cacao, Caramel & Toffee', desc: 'Rich, sweet, and full-bodied warmth', matchSlug: 'obsidian-velvet-flat-white' },
        { label: 'Wild Berry, Papaya & Tropical', desc: 'Exotic anaerobic honey fermentations', matchSlug: 'ember-reserve-yirgacheffe-natural' },
      ],
    },
    {
      title: 'What is your dream brewing ritual?',
      options: [
        { label: 'Mindful Pour-Over / V60', desc: 'Precision water stream and slow morning focus', matchSlug: 'guatemala-finca-el-injerto-chemex' },
        { label: 'Rich 9-Bar Espresso', desc: 'Dense crema and powerful aromatic punch', matchSlug: 'smoked-vanilla-ember-cortado' },
        { label: 'Whole Bean Fresh Bag at Home', desc: 'Grinding beans right before brewing', matchSlug: 'colombia-pink-bourbon-bag' },
      ],
    },
  ];

  const handleSelect = (optionIdx: number) => {
    const newAnswers = { ...answers, [step]: optionIdx };
    setAnswers(newAnswers);

    if (step < questions.length - 1) {
      setStep(step + 1);
    } else {
      // Calculate match
      const matchedSlug = questions[step].options[optionIdx].matchSlug;
      const match = INITIAL_PRODUCTS.find((p) => p.slug === matchedSlug) || INITIAL_PRODUCTS[0];
      setRecommendedProduct(match);
      setStep(questions.length);
    }
  };

  const handleReset = () => {
    setStep(0);
    setAnswers({});
    setRecommendedProduct(null);
  };

  return (
    <section id="quiz" style={{ padding: '80px 0', position: 'relative' }}>
      <div className="container">
        <div
          className="glass-panel"
          style={{
            maxWidth: '820px',
            margin: '0 auto',
            padding: '44px 32px',
            borderRadius: '28px',
            background: 'linear-gradient(135deg, rgba(30, 22, 17, 0.9) 0%, rgba(14, 10, 8, 0.95) 100%)',
            border: '1px solid var(--border-amber)',
            boxShadow: '0 20px 50px rgba(0,0,0,0.6), var(--glow-amber)',
          }}
        >
          {/* Header */}
          <div style={{ textAlign: 'center', marginBottom: '32px' }}>
            <div className="badge-amber" style={{ marginBottom: '12px' }}>
              <Sparkles size={14} />
              <span>Coffee Taste Matcher</span>
            </div>
            <h2 style={{ fontSize: '2rem', fontWeight: 700, color: '#fff', fontFamily: 'var(--font-serif)' }}>
              Find Your Soul Roast
            </h2>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem', marginTop: '6px' }}>
              Answer 3 quick sensory questions to discover your personalized barista pairing.
            </p>
          </div>

          {/* Quiz Content */}
          {step < questions.length ? (
            <div>
              {/* Progress Indicator */}
              <div style={{ display: 'flex', gap: '8px', marginBottom: '28px' }}>
                {questions.map((_, i) => (
                  <div
                    key={i}
                    style={{
                      flex: 1,
                      height: '4px',
                      borderRadius: '2px',
                      background: i <= step ? 'var(--accent-amber)' : 'rgba(255,255,255,0.1)',
                      transition: 'background 0.3s ease',
                    }}
                  />
                ))}
              </div>

              <h3 style={{ fontSize: '1.25rem', color: '#fff', marginBottom: '20px', fontWeight: 600 }}>
                Question {step + 1} of {questions.length}: {questions[step].title}
              </h3>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '14px' }}>
                {questions[step].options.map((opt, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleSelect(idx)}
                    style={{
                      padding: '18px 22px',
                      borderRadius: '16px',
                      textAlign: 'left',
                      background: 'rgba(255, 255, 255, 0.04)',
                      border: '1px solid var(--border-amber)',
                      color: '#fff',
                      transition: 'var(--transition-fast)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.background = 'rgba(245, 158, 11, 0.15)';
                      e.currentTarget.style.borderColor = 'var(--accent-amber-light)';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.background = 'rgba(255, 255, 255, 0.04)';
                      e.currentTarget.style.borderColor = 'var(--border-amber)';
                    }}
                  >
                    <div>
                      <div style={{ fontWeight: 700, fontSize: '1.05rem', color: 'var(--accent-cream)' }}>
                        {opt.label}
                      </div>
                      <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)', marginTop: '4px' }}>
                        {opt.desc}
                      </div>
                    </div>
                    <ArrowRight size={18} color="var(--accent-amber)" />
                  </button>
                ))}
              </div>
            </div>
          ) : (
            /* Results Screen */
            recommendedProduct && (
              <div style={{ textAlign: 'center', animation: 'fadeIn 0.4s ease-out' }}>
                <div style={{ fontSize: '0.85rem', color: 'var(--accent-amber-light)', fontWeight: 700, textTransform: 'uppercase', marginBottom: '8px' }}>
                  🎉 Your Perfect Roastery Match
                </div>

                <div
                  className="glass-panel"
                  style={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    gap: '24px',
                    padding: '24px',
                    borderRadius: '20px',
                    textAlign: 'left',
                    background: 'rgba(0,0,0,0.4)',
                    alignItems: 'center',
                    margin: '20px 0',
                  }}
                >
                  <img
                    src={recommendedProduct.image_url}
                    alt={recommendedProduct.name}
                    style={{ width: '130px', height: '130px', borderRadius: '16px', objectFit: 'cover' }}
                  />

                  <div style={{ flex: 1, minWidth: '240px' }}>
                    <div className="badge-amber" style={{ fontSize: '0.7rem', marginBottom: '6px' }}>
                      <Flame size={12} /> {recommendedProduct.roast_level || 'Specialty'} Roast
                    </div>
                    <h3 style={{ fontSize: '1.35rem', fontWeight: 700, color: '#fff', fontFamily: 'var(--font-serif)' }}>
                      {recommendedProduct.name}
                    </h3>
                    <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', margin: '6px 0 12px' }}>
                      {recommendedProduct.description}
                    </p>
                    <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                      {recommendedProduct.tasting_notes.map((n, i) => (
                        <span key={i} className="badge-tag">
                          {n}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div style={{ display: 'flex', justifyContent: 'center', gap: '12px' }}>
                  <button onClick={handleReset} className="btn-secondary" style={{ padding: '12px 20px', fontSize: '0.88rem' }}>
                    <RotateCcw size={16} /> Retake Quiz
                  </button>
                  <button
                    onClick={() => openProductModal(recommendedProduct)}
                    className="btn-primary"
                    style={{ padding: '12px 28px', fontSize: '0.95rem' }}
                  >
                    <span>Customize & Order (${recommendedProduct.price.toFixed(2)})</span>
                    <ArrowRight size={16} />
                  </button>
                </div>
              </div>
            )
          )}
        </div>
      </div>
    </section>
  );
};
