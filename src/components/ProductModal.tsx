'use client';

import React, { useState, useEffect } from 'react';
import { useCart } from '@/context/CartContext';
import { CartItemModifier } from '@/types';
import { X, Plus, Minus, Flame, Sparkles, Check, Coffee } from 'lucide-react';

export const ProductModal: React.FC = () => {
  const { selectedProductForModal, closeProductModal, addItem } = useCart();

  const isBeanBag = selectedProductForModal?.category_id === 'cat-beans';
  const isPastry = selectedProductForModal?.category_id === 'cat-bakery';
  const isDrink = !isBeanBag && !isPastry;

  // Modifiers state
  const [size, setSize] = useState<'8oz' | '12oz' | '16oz' | '250g' | '500g' | '1kg'>(
    isBeanBag ? '250g' : '12oz'
  );
  const [milkChoice, setMilkChoice] = useState<string>('Whole Milk');
  const [temperature, setTemperature] = useState<'Hot' | 'Iced'>('Hot');
  const [extraShots, setExtraShots] = useState<number>(0);
  const [sweetness, setSweetness] = useState<'0%' | '25%' | '50%' | '100%'>('0%');
  const [grindType, setGrindType] = useState<'Whole Bean' | 'French Press (Coarse)' | 'V60 / Filter (Medium)' | 'Espresso (Fine)'>(
    'Whole Bean'
  );
  const [specialInstructions, setSpecialInstructions] = useState<string>('');
  const [quantity, setQuantity] = useState<number>(1);

  // Reset states when a new product is selected
  useEffect(() => {
    if (selectedProductForModal) {
      const isBean = selectedProductForModal.category_id === 'cat-beans';
      setSize(isBean ? '250g' : '12oz');
      setMilkChoice('Whole Milk');
      setTemperature('Hot');
      setExtraShots(0);
      setSweetness('0%');
      setGrindType('Whole Bean');
      setSpecialInstructions('');
      setQuantity(1);
    }
  }, [selectedProductForModal]);

  if (!selectedProductForModal) return null;

  // Calculate live item price
  const calculateCurrentUnitPrice = (): number => {
    let price = selectedProductForModal.price;

    if (size === '12oz') price += 0.60;
    if (size === '16oz') price += 1.20;
    if (size === '500g') price = selectedProductForModal.price * 1.85;
    if (size === '1kg') price = selectedProductForModal.price * 3.5;

    if (isDrink && ['Oat Milk', 'Almond Milk', 'Coconut Milk'].includes(milkChoice)) {
      price += 0.75;
    }

    if (isDrink && extraShots > 0) {
      price += extraShots * 1.00;
    }

    return Number(price.toFixed(2));
  };

  const unitPrice = calculateCurrentUnitPrice();
  const totalPrice = Number((unitPrice * quantity).toFixed(2));

  const handleAddToCart = () => {
    const modifierPayload: CartItemModifier = {
      size,
      milkChoice: isDrink ? milkChoice : undefined,
      temperature: isDrink ? temperature : undefined,
      extraShots: isDrink ? extraShots : 0,
      sweetness: isDrink ? sweetness : undefined,
      grindType: isBeanBag ? grindType : undefined,
      specialInstructions: specialInstructions.trim() ? specialInstructions.trim() : undefined,
    };

    addItem(selectedProductForModal, modifierPayload, quantity);
    closeProductModal();
  };

  return (
    <div className="modal-overlay" onClick={closeProductModal}>
      <div
        className="glass-panel animate-slide-up"
        onClick={(e) => e.stopPropagation()}
        style={{
          width: '100%',
          maxWidth: '680px',
          maxHeight: '90vh',
          overflowY: 'auto',
          borderRadius: '24px',
          background: 'var(--bg-surface-elevated)',
          border: '1px solid var(--border-amber)',
          boxShadow: '0 25px 60px rgba(0, 0, 0, 0.8), var(--glow-amber)',
          position: 'relative',
        }}
      >
        {/* Close Button */}
        <button
          onClick={closeProductModal}
          style={{
            position: 'absolute',
            top: '16px',
            right: '16px',
            width: '36px',
            height: '36px',
            borderRadius: '50%',
            background: 'rgba(0, 0, 0, 0.6)',
            color: '#fff',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 10,
            border: '1px solid rgba(255, 255, 255, 0.15)',
          }}
        >
          <X size={18} />
        </button>

        {/* Product Hero Banner */}
        <div style={{ position: 'relative', height: '260px', width: '100%', overflow: 'hidden' }}>
          <img
            src={selectedProductForModal.image_url}
            alt={selectedProductForModal.name}
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          />
          <div
            style={{
              position: 'absolute',
              inset: 0,
              background: 'linear-gradient(180deg, rgba(0,0,0,0.2) 0%, var(--bg-surface-elevated) 100%)',
            }}
          />
          <div style={{ position: 'absolute', bottom: '16px', left: '24px', right: '24px' }}>
            <div style={{ display: 'flex', gap: '8px', marginBottom: '8px' }}>
              {selectedProductForModal.roast_level && (
                <span className="badge-amber" style={{ fontSize: '0.72rem' }}>
                  <Flame size={12} /> {selectedProductForModal.roast_level}
                </span>
              )}
              {selectedProductForModal.origin && (
                <span className="badge-tag" style={{ background: 'rgba(0,0,0,0.6)' }}>
                  📍 {selectedProductForModal.origin}
                </span>
              )}
            </div>
            <h2
              style={{
                fontSize: '1.6rem',
                fontWeight: 700,
                color: '#fff',
                fontFamily: 'var(--font-serif)',
                lineHeight: 1.2,
              }}
            >
              {selectedProductForModal.name}
            </h2>
          </div>
        </div>

        {/* Modal Body & Customization Controls */}
        <div style={{ padding: '24px' }}>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem', lineHeight: 1.6, marginBottom: '20px' }}>
            {selectedProductForModal.description}
          </p>

          {/* Tasting Notes */}
          {selectedProductForModal.tasting_notes && selectedProductForModal.tasting_notes.length > 0 && (
            <div style={{ marginBottom: '24px' }}>
              <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', display: 'block', marginBottom: '8px' }}>
                CUPPING TASTING PROFILE
              </span>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                {selectedProductForModal.tasting_notes.map((note, i) => (
                  <span
                    key={i}
                    style={{
                      padding: '4px 10px',
                      borderRadius: 'var(--radius-sm)',
                      background: 'rgba(245, 158, 11, 0.1)',
                      color: 'var(--accent-amber-light)',
                      border: '1px solid rgba(245, 158, 11, 0.25)',
                      fontSize: '0.78rem',
                      fontWeight: 600,
                    }}
                  >
                    ✨ {note}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Divider */}
          <div style={{ height: '1px', background: 'rgba(255,255,255,0.08)', margin: '20px 0' }} />

          {/* Option 1: Size Selector */}
          <div style={{ marginBottom: '22px' }}>
            <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 700, color: '#fff', marginBottom: '10px' }}>
              {isBeanBag ? 'Bag Weight' : 'Cup Size'}
            </label>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '10px' }}>
              {isBeanBag ? (
                <>
                  {[
                    { id: '250g', label: '250g Bag', extra: 'Base' },
                    { id: '500g', label: '500g Bag', extra: '+85%' },
                    { id: '1kg', label: '1kg Roaster', extra: '+250%' },
                  ].map((s) => (
                    <button
                      key={s.id}
                      onClick={() => setSize(s.id as any)}
                      style={{
                        padding: '12px',
                        borderRadius: 'var(--radius-md)',
                        textAlign: 'center',
                        background: size === s.id ? 'rgba(245, 158, 11, 0.18)' : 'rgba(255, 255, 255, 0.04)',
                        border: `1.5px solid ${size === s.id ? 'var(--accent-amber)' : 'var(--border-subtle)'}`,
                        color: size === s.id ? 'var(--accent-amber-light)' : 'var(--text-secondary)',
                      }}
                    >
                      <div style={{ fontWeight: 700, fontSize: '0.9rem' }}>{s.label}</div>
                      <div style={{ fontSize: '0.72rem', opacity: 0.75 }}>{s.extra}</div>
                    </button>
                  ))}
                </>
              ) : (
                <>
                  {[
                    { id: '8oz', label: '8oz Short', extra: 'Standard' },
                    { id: '12oz', label: '12oz Regular', extra: '+$0.60' },
                    { id: '16oz', label: '16oz Grande', extra: '+$1.20' },
                  ].map((s) => (
                    <button
                      key={s.id}
                      onClick={() => setSize(s.id as any)}
                      style={{
                        padding: '12px',
                        borderRadius: 'var(--radius-md)',
                        textAlign: 'center',
                        background: size === s.id ? 'rgba(245, 158, 11, 0.18)' : 'rgba(255, 255, 255, 0.04)',
                        border: `1.5px solid ${size === s.id ? 'var(--accent-amber)' : 'var(--border-subtle)'}`,
                        color: size === s.id ? 'var(--accent-amber-light)' : 'var(--text-secondary)',
                      }}
                    >
                      <div style={{ fontWeight: 700, fontSize: '0.9rem' }}>{s.label}</div>
                      <div style={{ fontSize: '0.72rem', opacity: 0.75 }}>{s.extra}</div>
                    </button>
                  ))}
                </>
              )}
            </div>
          </div>

          {/* Option 2: Temperature (Drinks only) */}
          {isDrink && (
            <div style={{ marginBottom: '22px' }}>
              <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 700, color: '#fff', marginBottom: '10px' }}>
                Temperature
              </label>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                {(['Hot', 'Iced'] as const).map((temp) => (
                  <button
                    key={temp}
                    onClick={() => setTemperature(temp)}
                    style={{
                      padding: '12px',
                      borderRadius: 'var(--radius-md)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '8px',
                      background: temperature === temp ? 'rgba(245, 158, 11, 0.18)' : 'rgba(255, 255, 255, 0.04)',
                      border: `1.5px solid ${temperature === temp ? 'var(--accent-amber)' : 'var(--border-subtle)'}`,
                      color: temperature === temp ? 'var(--accent-amber-light)' : 'var(--text-secondary)',
                      fontWeight: 700,
                    }}
                  >
                    <span>{temp === 'Hot' ? '🔥 Steamed Hot' : '🧊 Over Ice'}</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Option 3: Milk Options (Drinks only) */}
          {isDrink && (
            <div style={{ marginBottom: '22px' }}>
              <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 700, color: '#fff', marginBottom: '10px' }}>
                Choice of Milk
              </label>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(130px, 1fr))', gap: '8px' }}>
                {[
                  { name: 'Whole Milk', extra: 'Included' },
                  { name: 'Oat Milk', extra: '+$0.75' },
                  { name: 'Almond Milk', extra: '+$0.75' },
                  { name: 'Coconut Milk', extra: '+$0.75' },
                ].map((milk) => (
                  <button
                    key={milk.name}
                    onClick={() => setMilkChoice(milk.name)}
                    style={{
                      padding: '10px',
                      borderRadius: 'var(--radius-sm)',
                      background: milkChoice === milk.name ? 'rgba(245, 158, 11, 0.18)' : 'rgba(255, 255, 255, 0.04)',
                      border: `1.5px solid ${milkChoice === milk.name ? 'var(--accent-amber)' : 'var(--border-subtle)'}`,
                      color: milkChoice === milk.name ? 'var(--accent-amber-light)' : 'var(--text-secondary)',
                      textAlign: 'left',
                    }}
                  >
                    <div style={{ fontSize: '0.82rem', fontWeight: 600 }}>{milk.name}</div>
                    <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>{milk.extra}</div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Option 4: Extra Shots & Sweetness (Drinks only) */}
          {isDrink && (
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '22px' }}>
              {/* Extra Shots */}
              <div>
                <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 700, color: '#fff', marginBottom: '8px' }}>
                  Extra Espresso Shots
                </label>
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    padding: '8px 12px',
                    borderRadius: 'var(--radius-md)',
                    background: 'rgba(255, 255, 255, 0.04)',
                    border: '1px solid var(--border-subtle)',
                  }}
                >
                  <button
                    disabled={extraShots <= 0}
                    onClick={() => setExtraShots((s) => Math.max(0, s - 1))}
                    style={{ color: extraShots > 0 ? '#fff' : 'var(--text-muted)', padding: '4px' }}
                  >
                    <Minus size={16} />
                  </button>
                  <span style={{ fontWeight: 700, fontSize: '0.9rem', color: 'var(--accent-amber-light)' }}>
                    {extraShots === 0 ? 'None' : `+${extraShots} Shot ($${(extraShots * 1).toFixed(2)})`}
                  </span>
                  <button
                    disabled={extraShots >= 3}
                    onClick={() => setExtraShots((s) => Math.min(3, s + 1))}
                    style={{ color: extraShots < 3 ? '#fff' : 'var(--text-muted)', padding: '4px' }}
                  >
                    <Plus size={16} />
                  </button>
                </div>
              </div>

              {/* Sweetness */}
              <div>
                <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 700, color: '#fff', marginBottom: '8px' }}>
                  Sweetness Level
                </label>
                <select
                  value={sweetness}
                  onChange={(e) => setSweetness(e.target.value as any)}
                  style={{
                    width: '100%',
                    padding: '10px 12px',
                    borderRadius: 'var(--radius-md)',
                    background: '#140f0c',
                    color: '#fff',
                    border: '1px solid var(--border-subtle)',
                    outline: 'none',
                    fontSize: '0.85rem',
                  }}
                >
                  <option value="0%">0% (Unsweetened)</option>
                  <option value="25%">25% (Slightly Sweet)</option>
                  <option value="50%">50% (Balanced Sweet)</option>
                  <option value="100%">100% (Standard Sweet)</option>
                </select>
              </div>
            </div>
          )}

          {/* Option 5: Grind Type (Beans only) */}
          {isBeanBag && (
            <div style={{ marginBottom: '22px' }}>
              <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 700, color: '#fff', marginBottom: '10px' }}>
                Grind Preference
              </label>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '10px' }}>
                {[
                  'Whole Bean',
                  'French Press (Coarse)',
                  'V60 / Filter (Medium)',
                  'Espresso (Fine)',
                ].map((g) => (
                  <button
                    key={g}
                    onClick={() => setGrindType(g as any)}
                    style={{
                      padding: '10px 14px',
                      borderRadius: 'var(--radius-sm)',
                      background: grindType === g ? 'rgba(245, 158, 11, 0.18)' : 'rgba(255, 255, 255, 0.04)',
                      border: `1.5px solid ${grindType === g ? 'var(--accent-amber)' : 'var(--border-subtle)'}`,
                      color: grindType === g ? 'var(--accent-amber-light)' : 'var(--text-secondary)',
                      fontSize: '0.82rem',
                      fontWeight: 600,
                      textAlign: 'left',
                    }}
                  >
                    {g}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Special Instructions Note */}
          <div style={{ marginBottom: '24px' }}>
            <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 700, color: '#fff', marginBottom: '8px' }}>
              Barista Instructions (Optional)
            </label>
            <input
              type="text"
              placeholder="e.g. Extra hot, light ice, cocoa dusting..."
              value={specialInstructions}
              onChange={(e) => setSpecialInstructions(e.target.value)}
              style={{
                width: '100%',
                padding: '10px 14px',
                borderRadius: 'var(--radius-md)',
                background: 'rgba(255, 255, 255, 0.04)',
                border: '1px solid var(--border-subtle)',
                color: '#fff',
                fontSize: '0.88rem',
                outline: 'none',
              }}
            />
          </div>

          {/* Modal Footer: Stepper & Submit Button */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '16px',
              paddingTop: '20px',
              borderTop: '1px solid rgba(255, 255, 255, 0.08)',
            }}
          >
            {/* Quantity Stepper */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                background: 'rgba(255, 255, 255, 0.05)',
                padding: '6px 12px',
                borderRadius: 'var(--radius-full)',
                border: '1px solid var(--border-subtle)',
              }}
            >
              <button
                disabled={quantity <= 1}
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                style={{ color: quantity > 1 ? '#fff' : 'var(--text-muted)' }}
              >
                <Minus size={18} />
              </button>
              <span style={{ fontWeight: 800, fontSize: '1.05rem', minWidth: '20px', textAlign: 'center' }}>
                {quantity}
              </span>
              <button onClick={() => setQuantity((q) => q + 1)} style={{ color: '#fff' }}>
                <Plus size={18} />
              </button>
            </div>

            {/* Add to Cart CTA */}
            <button
              onClick={handleAddToCart}
              className="btn-primary"
              style={{
                flex: 1,
                padding: '14px 24px',
                fontSize: '1rem',
              }}
            >
              <Sparkles size={18} />
              <span>Add to Order • ${totalPrice.toFixed(2)}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
