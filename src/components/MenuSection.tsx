'use client';

import React, { useState, useEffect } from 'react';
import { Product, Category } from '@/types';
import { dbService } from '@/lib/dbService';
import { ProductCard } from './ProductCard';
import { Search, SlidersHorizontal, Flame, Coffee, Sparkles, Filter, X } from 'lucide-react';

export const MenuSection: React.FC = () => {
  const [categories, setCategories] = useState<Category[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedRoast, setSelectedRoast] = useState<string>('all');
  const [onlyVegan, setOnlyVegan] = useState<boolean>(false);
  const [onlySeasonal, setOnlySeasonal] = useState<boolean>(false);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  useEffect(() => {
    async function loadData() {
      setIsLoading(true);
      const [cats, prods] = await Promise.all([
        dbService.getCategories(),
        dbService.getProducts(),
      ]);
      setCategories(cats);
      setProducts(prods);
      setIsLoading(false);
    }
    loadData();
  }, []);

  // Filtering logic
  const filteredProducts = products.filter((item) => {
    // Category match
    if (selectedCategory !== 'all' && item.category_id !== selectedCategory) {
      return false;
    }
    // Roast level match
    if (selectedRoast !== 'all' && item.roast_level !== selectedRoast) {
      return false;
    }
    // Vegan toggle
    if (onlyVegan && !item.is_vegan) {
      return false;
    }
    // Seasonal toggle
    if (onlySeasonal && !item.is_seasonal) {
      return false;
    }
    // Search query match (in name, description, tasting notes, or origin)
    if (searchQuery.trim() !== '') {
      const q = searchQuery.toLowerCase();
      const inName = item.name.toLowerCase().includes(q);
      const inDesc = item.description.toLowerCase().includes(q);
      const inOrigin = item.origin ? item.origin.toLowerCase().includes(q) : false;
      const inNotes = item.tasting_notes.some((note) => note.toLowerCase().includes(q));
      return inName || inDesc || inOrigin || inNotes;
    }
    return true;
  });

  const resetFilters = () => {
    setSelectedCategory('all');
    setSearchQuery('');
    setSelectedRoast('all');
    setOnlyVegan(false);
    setOnlySeasonal(false);
  };

  return (
    <section id="menu" style={{ padding: '100px 0', position: 'relative' }}>
      <div className="container">
        {/* Section Header */}
        <div style={{ textAlign: 'center', maxWidth: '720px', margin: '0 auto 48px' }}>
          <div className="badge-amber" style={{ marginBottom: '14px' }}>
            <Coffee size={14} />
            <span>Artisanal Daily Menu</span>
          </div>
          <h2
            style={{
              fontSize: 'clamp(2rem, 4vw, 3rem)',
              fontWeight: 700,
              color: '#fff',
              marginBottom: '16px',
            }}
          >
            Crafted for the Discerning Palate
          </h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: '1.05rem', lineHeight: 1.6 }}>
            Every batch is roasted in micro-lots on our vintage cast-iron roaster and dialed to extraction perfection every morning.
          </p>
        </div>

        {/* Search & Secondary Filter Controls */}
        <div
          className="glass-panel"
          style={{
            padding: '18px 24px',
            borderRadius: '24px',
            marginBottom: '32px',
            display: 'flex',
            flexWrap: 'wrap',
            gap: '16px',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          {/* Search Input */}
          <div
            style={{
              position: 'relative',
              flex: '1 1 300px',
              maxWidth: '450px',
            }}
          >
            <Search
              size={18}
              style={{
                position: 'absolute',
                left: '14px',
                top: '50%',
                transform: 'translateY(-50%)',
                color: 'var(--text-muted)',
              }}
            />
            <input
              type="text"
              placeholder="Search roasts, tasting notes (e.g. jasmine, peach, vanilla)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              style={{
                width: '100%',
                padding: '12px 16px 12px 42px',
                borderRadius: 'var(--radius-full)',
                background: 'rgba(255, 255, 255, 0.05)',
                border: '1px solid var(--border-amber)',
                color: '#fff',
                fontSize: '0.9rem',
                outline: 'none',
              }}
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                style={{
                  position: 'absolute',
                  right: '12px',
                  top: '50%',
                  transform: 'translateY(-50%)',
                  color: 'var(--text-muted)',
                }}
              >
                <X size={16} />
              </button>
            )}
          </div>

          {/* Roast Filter Buttons & Toggles */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', alignItems: 'center' }}>
            <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '4px' }}>
              <Flame size={13} color="var(--accent-amber)" /> Roast:
            </span>
            {['all', 'Light', 'Medium', 'Dark', 'Espresso Blend'].map((roast) => (
              <button
                key={roast}
                onClick={() => setSelectedRoast(roast)}
                style={{
                  padding: '6px 12px',
                  borderRadius: 'var(--radius-full)',
                  fontSize: '0.78rem',
                  fontWeight: 600,
                  transition: 'var(--transition-fast)',
                  background: selectedRoast === roast ? 'var(--accent-amber)' : 'rgba(255, 255, 255, 0.05)',
                  color: selectedRoast === roast ? '#0c0a09' : 'var(--text-secondary)',
                  border: `1px solid ${selectedRoast === roast ? 'var(--accent-amber)' : 'var(--border-subtle)'}`,
                }}
              >
                {roast === 'all' ? 'All Roasts' : roast}
              </button>
            ))}

            {/* Quick dietary toggles */}
            <button
              onClick={() => setOnlyVegan(!onlyVegan)}
              style={{
                padding: '6px 12px',
                borderRadius: 'var(--radius-full)',
                fontSize: '0.78rem',
                fontWeight: 600,
                background: onlyVegan ? 'rgba(16, 185, 129, 0.2)' : 'rgba(255, 255, 255, 0.05)',
                color: onlyVegan ? '#34d399' : 'var(--text-secondary)',
                border: `1px solid ${onlyVegan ? '#10b981' : 'var(--border-subtle)'}`,
              }}
            >
              🌱 Vegan Only
            </button>

            <button
              onClick={() => setOnlySeasonal(!onlySeasonal)}
              style={{
                padding: '6px 12px',
                borderRadius: 'var(--radius-full)',
                fontSize: '0.78rem',
                fontWeight: 600,
                background: onlySeasonal ? 'rgba(239, 68, 68, 0.2)' : 'rgba(255, 255, 255, 0.05)',
                color: onlySeasonal ? '#f87171' : 'var(--text-secondary)',
                border: `1px solid ${onlySeasonal ? '#ef4444' : 'var(--border-subtle)'}`,
              }}
            >
              ✨ Seasonal
            </button>
          </div>
        </div>

        {/* Category Tabs */}
        <div
          style={{
            display: 'flex',
            gap: '10px',
            overflowX: 'auto',
            paddingBottom: '16px',
            marginBottom: '36px',
            scrollbarWidth: 'none',
          }}
        >
          <button
            onClick={() => setSelectedCategory('all')}
            style={{
              padding: '10px 22px',
              borderRadius: 'var(--radius-full)',
              fontSize: '0.9rem',
              fontWeight: 700,
              whiteSpace: 'nowrap',
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              transition: 'var(--transition-smooth)',
              background: selectedCategory === 'all' ? 'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)' : 'rgba(255, 255, 255, 0.05)',
              color: selectedCategory === 'all' ? '#0c0a09' : 'var(--text-primary)',
              border: selectedCategory === 'all' ? 'none' : '1px solid var(--border-subtle)',
              boxShadow: selectedCategory === 'all' ? '0 4px 14px rgba(245, 158, 11, 0.35)' : 'none',
            }}
          >
            <span>All Offerings</span>
            <span
              style={{
                fontSize: '0.75rem',
                opacity: 0.85,
                background: selectedCategory === 'all' ? 'rgba(0,0,0,0.2)' : 'rgba(255,255,255,0.1)',
                padding: '2px 7px',
                borderRadius: '10px',
              }}
            >
              {products.length}
            </span>
          </button>

          {categories.map((cat) => {
            const count = products.filter((p) => p.category_id === cat.id).length;
            const isSelected = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                style={{
                  padding: '10px 22px',
                  borderRadius: 'var(--radius-full)',
                  fontSize: '0.9rem',
                  fontWeight: 700,
                  whiteSpace: 'nowrap',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  transition: 'var(--transition-smooth)',
                  background: isSelected ? 'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)' : 'rgba(255, 255, 255, 0.05)',
                  color: isSelected ? '#0c0a09' : 'var(--text-primary)',
                  border: isSelected ? 'none' : '1px solid var(--border-subtle)',
                  boxShadow: isSelected ? '0 4px 14px rgba(245, 158, 11, 0.35)' : 'none',
                }}
              >
                <span>{cat.name}</span>
                <span
                  style={{
                    fontSize: '0.75rem',
                    opacity: 0.85,
                    background: isSelected ? 'rgba(0,0,0,0.2)' : 'rgba(255,255,255,0.1)',
                    padding: '2px 7px',
                    borderRadius: '10px',
                  }}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Products Grid */}
        {isLoading ? (
          <div style={{ textAlign: 'center', padding: '60px 0', color: 'var(--text-muted)' }}>
            <Coffee size={36} className="pulse-glow" style={{ margin: '0 auto 16px', display: 'block', color: 'var(--accent-amber)' }} />
            <p>Brewing the freshest menu items...</p>
          </div>
        ) : filteredProducts.length > 0 ? (
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
              gap: '28px',
            }}
          >
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          /* Empty State */
          <div
            className="glass-panel"
            style={{
              textAlign: 'center',
              padding: '60px 24px',
              borderRadius: '24px',
              maxWidth: '500px',
              margin: '40px auto',
            }}
          >
            <Coffee size={42} style={{ color: 'var(--accent-amber)', marginBottom: '16px' }} />
            <h3 style={{ fontSize: '1.3rem', marginBottom: '8px', color: '#fff' }}>No Matching Roasts Found</h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '24px' }}>
              We couldn’t find any items matching your active search or filters.
            </p>
            <button onClick={resetFilters} className="btn-primary" style={{ fontSize: '0.88rem' }}>
              Reset All Filters
            </button>
          </div>
        )}
      </div>
    </section>
  );
};
