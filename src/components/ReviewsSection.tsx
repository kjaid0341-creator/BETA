'use client';

import React, { useState, useEffect } from 'react';
import { dbService } from '@/lib/dbService';
import { Review } from '@/types';
import { Star, MessageSquare, Plus, CheckCircle, Flame, Sparkles } from 'lucide-react';

export const ReviewsSection: React.FC = () => {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [authorName, setAuthorName] = useState('');
  const [rating, setRating] = useState(5);
  const [favoriteItem, setFavoriteItem] = useState('Smoked Vanilla Ember Cortado');
  const [comment, setComment] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    async function loadReviews() {
      const data = await dbService.getReviews();
      setReviews(data);
    }
    loadReviews();
  }, []);

  const handleSubmitReview = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!authorName || !comment) return;

    setIsSubmitting(true);
    try {
      const newRev = await dbService.createReview({
        author_name: authorName,
        rating,
        favorite_item: favoriteItem,
        comment,
        is_verified: true,
      });
      setReviews([newRev, ...reviews]);
      setIsModalOpen(false);
      setAuthorName('');
      setComment('');
    } catch (err) {
      console.error('Error submitting review:', err);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="reviews" style={{ padding: '100px 0', position: 'relative' }}>
      <div className="container">
        {/* Header & Write Review Action */}
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            alignItems: 'flex-end',
            marginBottom: '48px',
            gap: '24px',
          }}
        >
          <div>
            <div className="badge-amber" style={{ marginBottom: '12px' }}>
              <Star size={14} />
              <span>Community Reverence</span>
            </div>
            <h2 style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 700, color: '#fff' }}>
              Loved by Coffee Purists
            </h2>
            <p style={{ color: 'var(--text-secondary)', fontSize: '1rem', marginTop: '6px' }}>
              Read authentic feedback from regular guests, specialty baristas, and certified Q-Graders.
            </p>
          </div>

          <button
            onClick={() => setIsModalOpen(true)}
            className="btn-secondary"
            style={{ padding: '12px 24px', fontSize: '0.92rem' }}
          >
            <Plus size={16} />
            <span>Write a Review</span>
          </button>
        </div>

        {/* Reviews Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
            gap: '24px',
          }}
        >
          {reviews.map((rev) => (
            <div
              key={rev.id}
              className="glass-panel"
              style={{
                padding: '24px',
                borderRadius: '20px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
              }}
            >
              <div>
                {/* Rating stars */}
                <div style={{ display: 'flex', gap: '4px', marginBottom: '14px' }}>
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      size={16}
                      fill={i < rev.rating ? 'var(--accent-amber-light)' : 'none'}
                      stroke={i < rev.rating ? 'none' : 'rgba(255,255,255,0.2)'}
                    />
                  ))}
                </div>

                {/* Comment */}
                <p style={{ color: 'var(--text-primary)', fontSize: '0.92rem', lineHeight: 1.6, fontStyle: 'italic', marginBottom: '20px' }}>
                  "{rev.comment}"
                </p>
              </div>

              {/* Author & Favorite item */}
              <div style={{ borderTop: '1px solid rgba(255,255,255,0.06)', paddingTop: '14px' }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <div style={{ fontWeight: 700, fontSize: '0.95rem', color: '#fff' }}>
                    {rev.author_name}
                  </div>
                  {rev.is_verified && (
                    <span style={{ fontSize: '0.72rem', color: '#34d399', display: 'flex', alignItems: 'center', gap: '3px' }}>
                      <CheckCircle size={12} /> Verified
                    </span>
                  )}
                </div>
                {rev.favorite_item && (
                  <div style={{ fontSize: '0.75rem', color: 'var(--accent-amber-light)', marginTop: '4px' }}>
                    Favorite: {rev.favorite_item}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Modal to Write Review */}
        {isModalOpen && (
          <div className="modal-overlay" onClick={() => setIsModalOpen(false)}>
            <div
              className="glass-panel animate-slide-up"
              onClick={(e) => e.stopPropagation()}
              style={{
                width: '100%',
                maxWidth: '500px',
                padding: '28px',
                borderRadius: '24px',
                background: 'var(--bg-surface-elevated)',
                border: '1px solid var(--border-amber)',
              }}
            >
              <h3 style={{ fontSize: '1.4rem', fontWeight: 700, color: '#fff', fontFamily: 'var(--font-serif)', marginBottom: '18px' }}>
                Share Your Experience
              </h3>

              <form onSubmit={handleSubmitReview} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 700, color: 'var(--text-secondary)', marginBottom: '6px' }}>
                    Your Name
                  </label>
                  <input
                    required
                    type="text"
                    placeholder="e.g. Jordan Hayes"
                    value={authorName}
                    onChange={(e) => setAuthorName(e.target.value)}
                    style={reviewInputStyle}
                  />
                </div>

                {/* Star rating selector */}
                <div>
                  <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 700, color: 'var(--text-secondary)', marginBottom: '6px' }}>
                    Rating ({rating} Stars)
                  </label>
                  <div style={{ display: 'flex', gap: '8px' }}>
                    {[1, 2, 3, 4, 5].map((s) => (
                      <button
                        type="button"
                        key={s}
                        onClick={() => setRating(s)}
                        style={{ padding: '6px' }}
                      >
                        <Star
                          size={24}
                          fill={s <= rating ? 'var(--accent-amber-light)' : 'none'}
                          stroke={s <= rating ? 'none' : 'rgba(255,255,255,0.3)'}
                        />
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 700, color: 'var(--text-secondary)', marginBottom: '6px' }}>
                    Favorite Drink / Food
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Gesha V60 or Pistachio Croissant"
                    value={favoriteItem}
                    onChange={(e) => setFavoriteItem(e.target.value)}
                    style={reviewInputStyle}
                  />
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 700, color: 'var(--text-secondary)', marginBottom: '6px' }}>
                    Review Comments
                  </label>
                  <textarea
                    required
                    rows={4}
                    placeholder="Tell the community how the roast tasted, extraction quality, atmosphere..."
                    value={comment}
                    onChange={(e) => setComment(e.target.value)}
                    style={{ ...reviewInputStyle, resize: 'none' }}
                  />
                </div>

                <div style={{ display: 'flex', gap: '12px', marginTop: '10px' }}>
                  <button
                    type="button"
                    onClick={() => setIsModalOpen(false)}
                    className="btn-secondary"
                    style={{ padding: '12px 20px', flex: 1 }}
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="btn-primary"
                    style={{ padding: '12px 24px', flex: 2 }}
                  >
                    {isSubmitting ? 'Posting...' : 'Publish Review'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

const reviewInputStyle: React.CSSProperties = {
  width: '100%',
  padding: '10px 14px',
  borderRadius: 'var(--radius-sm)',
  background: 'rgba(0, 0, 0, 0.4)',
  border: '1px solid var(--border-amber)',
  color: '#fff',
  fontSize: '0.88rem',
  outline: 'none',
};
