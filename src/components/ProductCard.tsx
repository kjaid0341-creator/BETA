'use client';

import React from 'react';
import { Product } from '@/types';
import { useCart } from '@/context/CartContext';
import { Star, Flame, Sparkles, Plus, Sliders } from 'lucide-react';

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { openProductModal, addItem } = useCart();

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.stopPropagation();
    const isBean = product.category_id === 'cat-beans';
    addItem(
      product,
      {
        size: isBean ? '250g' : '12oz',
        milkChoice: isBean ? undefined : 'Whole Milk',
        temperature: 'Hot',
        extraShots: 0,
        sweetness: '0%',
        grindType: isBean ? 'Whole Bean' : undefined,
      },
      1
    );
  };

  return (
    <div
      onClick={() => openProductModal(product)}
      className="glass-panel"
      style={{
        borderRadius: '20px',
        overflow: 'hidden',
        cursor: 'pointer',
        transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
        display: 'flex',
        flexDirection: 'column',
        height: '100%',
        position: 'relative',
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = 'translateY(-6px)';
        e.currentTarget.style.borderColor = 'var(--accent-amber)';
        e.currentTarget.style.boxShadow = '0 20px 35px rgba(0, 0, 0, 0.6), var(--glow-amber)';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = 'translateY(0)';
        e.currentTarget.style.borderColor = 'var(--border-amber)';
        e.currentTarget.style.boxShadow = 'var(--shadow-md)';
      }}
    >
      {/* Product Image Container */}
      <div style={{ position: 'relative', width: '100%', height: '220px', overflow: 'hidden' }}>
        <img
          src={product.image_url}
          alt={product.name}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            transition: 'transform 0.5s ease',
          }}
          className="product-img"
        />
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: 'linear-gradient(180deg, rgba(0,0,0,0.1) 0%, rgba(10, 8, 6, 0.8) 100%)',
          }}
        />

        {/* Badges */}
        <div style={{ position: 'absolute', top: '12px', left: '12px', display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
          {product.is_popular && (
            <span className="badge-amber" style={{ fontSize: '0.7rem', padding: '3px 8px' }}>
              <Sparkles size={11} /> Popular
            </span>
          )}
          {product.is_seasonal && (
            <span
              style={{
                fontSize: '0.7rem',
                padding: '3px 8px',
                borderRadius: 'var(--radius-full)',
                background: 'rgba(239, 68, 68, 0.2)',
                border: '1px solid rgba(239, 68, 68, 0.5)',
                color: '#fca5a5',
                fontWeight: 700,
                textTransform: 'uppercase',
              }}
            >
              Seasonal
            </span>
          )}
        </div>

        {/* Rating pill */}
        <div
          style={{
            position: 'absolute',
            top: '12px',
            right: '12px',
            background: 'rgba(10, 8, 6, 0.85)',
            backdropFilter: 'blur(8px)',
            border: '1px solid rgba(255, 255, 255, 0.1)',
            borderRadius: 'var(--radius-full)',
            padding: '3px 8px',
            display: 'flex',
            alignItems: 'center',
            gap: '4px',
            fontSize: '0.75rem',
            color: 'var(--accent-amber-light)',
            fontWeight: 700,
          }}
        >
          <Star size={12} fill="var(--accent-amber-light)" stroke="none" />
          <span>{product.rating}</span>
        </div>

        {/* Roast level / Origin tag overlay */}
        <div
          style={{
            position: 'absolute',
            bottom: '10px',
            left: '12px',
            right: '12px',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}
        >
          {product.roast_level && product.roast_level !== 'N/A' && (
            <span className="badge-tag" style={{ background: 'rgba(0,0,0,0.7)', borderColor: 'rgba(245, 158, 11, 0.3)' }}>
              <Flame size={11} color="var(--accent-amber)" style={{ marginRight: '4px' }} />
              {product.roast_level} Roast
            </span>
          )}
          {product.origin && (
            <span className="badge-tag" style={{ background: 'rgba(0,0,0,0.7)' }}>
              {product.origin.split(',')[0]}
            </span>
          )}
        </div>
      </div>

      {/* Product Information */}
      <div style={{ padding: '18px', display: 'flex', flexDirection: 'column', flexGrow: 1, justifyContent: 'space-between' }}>
        <div>
          <h3
            style={{
              fontSize: '1.15rem',
              fontWeight: 700,
              marginBottom: '8px',
              color: '#fff',
              fontFamily: 'var(--font-serif)',
              lineHeight: 1.3,
            }}
          >
            {product.name}
          </h3>
          <p
            style={{
              fontSize: '0.85rem',
              color: 'var(--text-secondary)',
              lineHeight: 1.5,
              marginBottom: '14px',
              display: '-webkit-box',
              WebkitLineClamp: 2,
              WebkitBoxOrient: 'vertical',
              overflow: 'hidden',
            }}
          >
            {product.description}
          </p>

          {/* Tasting Notes */}
          {product.tasting_notes && product.tasting_notes.length > 0 && (
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '5px', marginBottom: '16px' }}>
              {product.tasting_notes.slice(0, 3).map((note, idx) => (
                <span
                  key={idx}
                  style={{
                    fontSize: '0.7rem',
                    padding: '2px 7px',
                    borderRadius: '4px',
                    background: 'rgba(245, 158, 11, 0.08)',
                    color: 'var(--accent-cream)',
                    border: '1px solid rgba(245, 158, 11, 0.2)',
                  }}
                >
                  {note}
                </span>
              ))}
            </div>
          )}
        </div>

        {/* Footer: Price & Action Buttons */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            paddingTop: '12px',
            borderTop: '1px solid rgba(255, 255, 255, 0.06)',
          }}
        >
          <div>
            <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', display: 'block' }}>Starting from</span>
            <span style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--accent-amber-light)', fontFamily: 'var(--font-serif)' }}>
              ${product.price.toFixed(2)}
            </span>
          </div>

          <div style={{ display: 'flex', gap: '8px' }}>
            <button
              onClick={handleQuickAdd}
              title="Quick Add to Cart"
              style={{
                width: '38px',
                height: '38px',
                borderRadius: '50%',
                background: 'rgba(255, 255, 255, 0.08)',
                color: '#fff',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                border: '1px solid var(--border-amber)',
                transition: 'var(--transition-fast)',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = 'var(--accent-amber)';
                e.currentTarget.style.color = '#0c0a09';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = 'rgba(255, 255, 255, 0.08)';
                e.currentTarget.style.color = '#fff';
              }}
            >
              <Plus size={18} />
            </button>

            <button
              onClick={() => openProductModal(product)}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '5px',
                padding: '8px 14px',
                borderRadius: 'var(--radius-full)',
                background: 'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)',
                color: '#0c0a09',
                fontSize: '0.82rem',
                fontWeight: 700,
                boxShadow: '0 2px 8px rgba(245, 158, 11, 0.3)',
              }}
            >
              <Sliders size={13} />
              <span>Customize</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
