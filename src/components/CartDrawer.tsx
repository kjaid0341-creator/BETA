'use client';

import React, { useState } from 'react';
import { useCart } from '@/context/CartContext';
import { OrderCustomerInfo } from '@/types';
import confetti from 'canvas-confetti';
import {
  X,
  Trash2,
  Plus,
  Minus,
  ShoppingBag,
  ArrowRight,
  Sparkles,
  Tag,
  CheckCircle2,
  Clock,
  Truck,
  Coffee,
  MapPin,
  Flame,
} from 'lucide-react';

export const CartDrawer: React.FC = () => {
  const {
    items,
    removeItem,
    updateQuantity,
    isCartOpen,
    closeCart,
    orderType,
    setOrderType,
    couponCode,
    discountPercentage,
    applyCoupon,
    removeCoupon,
    subtotal,
    discountAmount,
    deliveryFee,
    tax,
    total,
    totalItemsCount,
    placeOrder,
  } = useCart();

  const [isCheckingOut, setIsCheckingOut] = useState(false);
  const [inputCoupon, setInputCoupon] = useState('');
  const [couponFeedback, setCouponFeedback] = useState<{ success?: boolean; message?: string } | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Customer Form state
  const [customerInfo, setCustomerInfo] = useState<OrderCustomerInfo>({
    name: '',
    email: '',
    phone: '',
    orderType: orderType,
    pickupTime: 'ASAP (~10-15 mins)',
    deliveryAddress: '',
    tableNumber: '',
    notes: '',
  });

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputCoupon.trim()) return;
    const res = applyCoupon(inputCoupon);
    setCouponFeedback(res);
    if (res.success) {
      setInputCoupon('');
    }
  };

  const handleCheckoutSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (items.length === 0) return;

    if (!customerInfo.name || !customerInfo.email || !customerInfo.phone) {
      alert('Please fill in your name, email, and phone number.');
      return;
    }

    if (orderType === 'delivery' && !customerInfo.deliveryAddress) {
      alert('Please enter your delivery street address.');
      return;
    }

    setIsSubmitting(true);
    try {
      // Trigger festive confetti
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#f59e0b', '#fbbf24', '#d97706', '#ffffff'],
      });

      await placeOrder({
        ...customerInfo,
        orderType,
      });
      setIsCheckingOut(false);
    } catch (err) {
      console.error('Order error:', err);
      alert('An error occurred placing your order. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!isCartOpen) return null;

  return (
    <div className="modal-overlay" onClick={closeCart} style={{ justifyContent: 'flex-end', padding: 0 }}>
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          width: '100%',
          maxWidth: '520px',
          height: '100vh',
          background: 'var(--bg-surface-elevated)',
          borderLeft: '1px solid var(--border-amber)',
          boxShadow: '-10px 0 40px rgba(0, 0, 0, 0.8)',
          display: 'flex',
          flexDirection: 'column',
          position: 'relative',
          animation: 'slideInRight 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
        }}
      >
        {/* Header */}
        <div
          style={{
            padding: '22px 24px',
            borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <div
              style={{
                width: '36px',
                height: '36px',
                borderRadius: '50%',
                background: 'rgba(245, 158, 11, 0.15)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'var(--accent-amber-light)',
              }}
            >
              <ShoppingBag size={18} />
            </div>
            <div>
              <h2 style={{ fontSize: '1.2rem', fontWeight: 700, color: '#fff', fontFamily: 'var(--font-serif)' }}>
                {isCheckingOut ? 'Express Checkout' : `Your Cart (${totalItemsCount})`}
              </h2>
              <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                {isCheckingOut ? 'Finalize details & place order' : 'Freshly prepared to order'}
              </span>
            </div>
          </div>

          <button
            onClick={closeCart}
            style={{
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
        </div>

        {/* Fulfillment Mode Selector */}
        {!isCheckingOut && (
          <div style={{ padding: '16px 24px', background: 'rgba(0,0,0,0.2)', borderBottom: '1px solid var(--border-subtle)' }}>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '8px' }}>
              {[
                { type: 'pickup', label: 'Cafe Pickup', icon: <Clock size={14} /> },
                { type: 'delivery', label: 'Local Delivery', icon: <Truck size={14} /> },
                { type: 'dine_in', label: 'Dine-In Table', icon: <Coffee size={14} /> },
              ].map((m) => (
                <button
                  key={m.type}
                  onClick={() => {
                    setOrderType(m.type as any);
                    setCustomerInfo((prev) => ({ ...prev, orderType: m.type as any }));
                  }}
                  style={{
                    padding: '8px',
                    borderRadius: 'var(--radius-sm)',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    gap: '4px',
                    background: orderType === m.type ? 'rgba(245, 158, 11, 0.2)' : 'rgba(255, 255, 255, 0.03)',
                    border: `1px solid ${orderType === m.type ? 'var(--accent-amber)' : 'transparent'}`,
                    color: orderType === m.type ? 'var(--accent-amber-light)' : 'var(--text-muted)',
                    fontSize: '0.78rem',
                    fontWeight: 700,
                  }}
                >
                  {m.icon}
                  <span>{m.label}</span>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Body Content */}
        <div style={{ flex: 1, overflowY: 'auto', padding: '24px' }}>
          {items.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '60px 20px', color: 'var(--text-muted)' }}>
              <Coffee size={48} style={{ color: 'var(--accent-amber)', opacity: 0.5, marginBottom: '16px' }} />
              <h3 style={{ fontSize: '1.2rem', color: '#fff', marginBottom: '8px' }}>Your Cart is Empty</h3>
              <p style={{ fontSize: '0.88rem', marginBottom: '24px' }}>
                Discover our single-origin roasts and artisanal pastries to start your order.
              </p>
              <button onClick={closeCart} className="btn-primary" style={{ fontSize: '0.88rem' }}>
                Explore Menu
              </button>
            </div>
          ) : !isCheckingOut ? (
            /* Items List View */
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              {items.map((item) => (
                <div
                  key={item.id}
                  style={{
                    display: 'flex',
                    gap: '14px',
                    padding: '14px',
                    borderRadius: '16px',
                    background: 'rgba(255, 255, 255, 0.03)',
                    border: '1px solid var(--border-subtle)',
                  }}
                >
                  <img
                    src={item.product.image_url}
                    alt={item.product.name}
                    style={{ width: '70px', height: '70px', borderRadius: '12px', objectFit: 'cover' }}
                  />

                  <div style={{ flex: 1 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                      <h4 style={{ fontSize: '0.95rem', fontWeight: 700, color: '#fff', lineHeight: 1.2 }}>
                        {item.product.name}
                      </h4>
                      <button
                        onClick={() => removeItem(item.id)}
                        style={{ color: 'var(--text-muted)', padding: '2px' }}
                        title="Remove item"
                      >
                        <Trash2 size={15} />
                      </button>
                    </div>

                    {/* Modifiers Badges */}
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '4px', margin: '6px 0' }}>
                      <span className="badge-tag">{item.modifiers.size}</span>
                      {item.modifiers.temperature && <span className="badge-tag">{item.modifiers.temperature}</span>}
                      {item.modifiers.milkChoice && item.modifiers.milkChoice !== 'Whole Milk' && (
                        <span className="badge-tag">{item.modifiers.milkChoice}</span>
                      )}
                      {item.modifiers.extraShots > 0 && (
                        <span className="badge-tag">+{item.modifiers.extraShots} Shot</span>
                      )}
                      {item.modifiers.grindType && (
                        <span className="badge-tag">{item.modifiers.grindType}</span>
                      )}
                    </div>

                    {/* Quantity Stepper & Price */}
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '6px' }}>
                      <div
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: '8px',
                          background: 'rgba(0, 0, 0, 0.3)',
                          padding: '3px 8px',
                          borderRadius: 'var(--radius-full)',
                          border: '1px solid var(--border-subtle)',
                        }}
                      >
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          style={{ color: '#fff', display: 'flex' }}
                        >
                          <Minus size={13} />
                        </button>
                        <span style={{ fontSize: '0.85rem', fontWeight: 700, minWidth: '16px', textAlign: 'center' }}>
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          style={{ color: '#fff', display: 'flex' }}
                        >
                          <Plus size={13} />
                        </button>
                      </div>

                      <div style={{ fontWeight: 800, color: 'var(--accent-amber-light)', fontSize: '1rem' }}>
                        ${item.totalPrice.toFixed(2)}
                      </div>
                    </div>
                  </div>
                </div>
              ))}

              {/* Coupon Code Section */}
              <div
                style={{
                  padding: '16px',
                  borderRadius: '16px',
                  background: 'rgba(245, 158, 11, 0.05)',
                  border: '1px dashed rgba(245, 158, 11, 0.3)',
                  marginTop: '10px',
                }}
              >
                {couponCode ? (
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--accent-amber-light)' }}>
                      <CheckCircle2 size={16} />
                      <span style={{ fontSize: '0.88rem', fontWeight: 700 }}>
                        Code {couponCode} applied ({discountPercentage}% OFF)
                      </span>
                    </div>
                    <button
                      onClick={removeCoupon}
                      style={{ fontSize: '0.75rem', color: '#f87171', textDecoration: 'underline' }}
                    >
                      Remove
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleApplyCoupon} style={{ display: 'flex', gap: '8px' }}>
                    <input
                      type="text"
                      placeholder="Promo Code (try EMBER15 or AROMA20)"
                      value={inputCoupon}
                      onChange={(e) => setInputCoupon(e.target.value)}
                      style={{
                        flex: 1,
                        padding: '8px 12px',
                        borderRadius: 'var(--radius-sm)',
                        background: 'rgba(0, 0, 0, 0.4)',
                        border: '1px solid var(--border-subtle)',
                        color: '#fff',
                        fontSize: '0.85rem',
                        outline: 'none',
                      }}
                    />
                    <button
                      type="submit"
                      style={{
                        padding: '8px 16px',
                        borderRadius: 'var(--radius-sm)',
                        background: 'var(--accent-amber)',
                        color: '#0c0a09',
                        fontWeight: 700,
                        fontSize: '0.82rem',
                      }}
                    >
                      Apply
                    </button>
                  </form>
                )}
                {couponFeedback && !couponCode && (
                  <div style={{ fontSize: '0.75rem', color: '#f87171', marginTop: '6px' }}>
                    {couponFeedback.message}
                  </div>
                )}
              </div>
            </div>
          ) : (
            /* Checkout Form View */
            <form id="checkout-form" onSubmit={handleCheckoutSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div>
                <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 700, color: 'var(--text-secondary)', marginBottom: '6px' }}>
                  Full Name *
                </label>
                <input
                  required
                  type="text"
                  placeholder="e.g. Alex Morgan"
                  value={customerInfo.name}
                  onChange={(e) => setCustomerInfo({ ...customerInfo, name: e.target.value })}
                  style={formInputStyle}
                />
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 700, color: 'var(--text-secondary)', marginBottom: '6px' }}>
                    Email Address *
                  </label>
                  <input
                    required
                    type="email"
                    placeholder="alex@example.com"
                    value={customerInfo.email}
                    onChange={(e) => setCustomerInfo({ ...customerInfo, email: e.target.value })}
                    style={formInputStyle}
                  />
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 700, color: 'var(--text-secondary)', marginBottom: '6px' }}>
                    Phone Number *
                  </label>
                  <input
                    required
                    type="tel"
                    placeholder="(555) 000-0000"
                    value={customerInfo.phone}
                    onChange={(e) => setCustomerInfo({ ...customerInfo, phone: e.target.value })}
                    style={formInputStyle}
                  />
                </div>
              </div>

              {/* Dynamic Fulfillment Fields */}
              {orderType === 'pickup' && (
                <div>
                  <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 700, color: 'var(--text-secondary)', marginBottom: '6px' }}>
                    Target Pickup Time
                  </label>
                  <select
                    value={customerInfo.pickupTime}
                    onChange={(e) => setCustomerInfo({ ...customerInfo, pickupTime: e.target.value })}
                    style={formInputStyle}
                  >
                    <option value="ASAP (~10-15 mins)">ASAP (~10-15 mins)</option>
                    <option value="In 30 mins">In 30 mins</option>
                    <option value="In 45 mins">In 45 mins</option>
                    <option value="In 1 hour">In 1 hour</option>
                  </select>
                </div>
              )}

              {orderType === 'delivery' && (
                <div>
                  <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 700, color: 'var(--text-secondary)', marginBottom: '6px' }}>
                    Delivery Street Address *
                  </label>
                  <input
                    required
                    type="text"
                    placeholder="e.g. 742 Evergreen Terrace, Apt 4B"
                    value={customerInfo.deliveryAddress}
                    onChange={(e) => setCustomerInfo({ ...customerInfo, deliveryAddress: e.target.value })}
                    style={formInputStyle}
                  />
                </div>
              )}

              {orderType === 'dine_in' && (
                <div>
                  <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 700, color: 'var(--text-secondary)', marginBottom: '6px' }}>
                    Table / Seating Number
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Table #12 or Patio Bar"
                    value={customerInfo.tableNumber}
                    onChange={(e) => setCustomerInfo({ ...customerInfo, tableNumber: e.target.value })}
                    style={formInputStyle}
                  />
                </div>
              )}

              <div>
                <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 700, color: 'var(--text-secondary)', marginBottom: '6px' }}>
                  Special Notes for Barista
                </label>
                <textarea
                  rows={2}
                  placeholder="e.g. Leave in pickup cubby #3, ring doorbell..."
                  value={customerInfo.notes}
                  onChange={(e) => setCustomerInfo({ ...customerInfo, notes: e.target.value })}
                  style={{ ...formInputStyle, resize: 'none' }}
                />
              </div>

              {/* Payment Preview Banner */}
              <div
                style={{
                  padding: '12px 16px',
                  borderRadius: '12px',
                  background: 'rgba(16, 185, 129, 0.1)',
                  border: '1px solid rgba(16, 185, 129, 0.3)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '10px',
                  color: '#34d399',
                  fontSize: '0.82rem',
                }}
              >
                <Sparkles size={16} />
                <span>Instant Coffee Pay • Pay in Cafe or Online Card Simulator</span>
              </div>
            </form>
          )}
        </div>

        {/* Footer: Price Calculations & Actions */}
        {items.length > 0 && (
          <div
            style={{
              padding: '20px 24px',
              borderTop: '1px solid rgba(255, 255, 255, 0.08)',
              background: 'rgba(10, 8, 6, 0.95)',
            }}
          >
            {/* Calculation Lines */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', marginBottom: '16px', fontSize: '0.85rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--text-secondary)' }}>
                <span>Subtotal</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>
              {discountAmount > 0 && (
                <div style={{ display: 'flex', justifyContent: 'space-between', color: '#34d399' }}>
                  <span>Discount ({discountPercentage}%)</span>
                  <span>-${discountAmount.toFixed(2)}</span>
                </div>
              )}
              {orderType === 'delivery' && (
                <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--text-secondary)' }}>
                  <span>Delivery Fee {subtotal > 35 && <span style={{ color: '#34d399' }}>(Free &gt;$35)</span>}</span>
                  <span>${deliveryFee.toFixed(2)}</span>
                </div>
              )}
              <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--text-secondary)' }}>
                <span>Estimated Tax (8.25%)</span>
                <span>${tax.toFixed(2)}</span>
              </div>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  color: '#fff',
                  fontWeight: 800,
                  fontSize: '1.15rem',
                  paddingTop: '8px',
                  borderTop: '1px solid rgba(255, 255, 255, 0.08)',
                }}
              >
                <span>Total Due</span>
                <span style={{ color: 'var(--accent-amber-light)' }}>${total.toFixed(2)}</span>
              </div>
            </div>

            {/* Buttons */}
            {!isCheckingOut ? (
              <button
                onClick={() => setIsCheckingOut(true)}
                className="btn-primary"
                style={{ width: '100%', padding: '14px', fontSize: '1rem' }}
              >
                <span>Proceed to Checkout</span>
                <ArrowRight size={18} />
              </button>
            ) : (
              <div style={{ display: 'flex', gap: '10px' }}>
                <button
                  type="button"
                  onClick={() => setIsCheckingOut(false)}
                  className="btn-secondary"
                  style={{ padding: '14px 20px', fontSize: '0.9rem' }}
                >
                  Back
                </button>
                <button
                  type="submit"
                  form="checkout-form"
                  disabled={isSubmitting}
                  className="btn-primary"
                  style={{ flex: 1, padding: '14px', fontSize: '1rem' }}
                >
                  {isSubmitting ? (
                    <span>Transmitting Order...</span>
                  ) : (
                    <>
                      <Sparkles size={18} />
                      <span>Confirm & Place Order (${total.toFixed(2)})</span>
                    </>
                  )}
                </button>
              </div>
            )}
          </div>
        )}
      </div>

      <style jsx>{`
        @keyframes slideInRight {
          from {
            transform: translateX(100%);
          }
          to {
            transform: translateX(0);
          }
        }
      `}</style>
    </div>
  );
};

const formInputStyle: React.CSSProperties = {
  width: '100%',
  padding: '10px 14px',
  borderRadius: 'var(--radius-sm)',
  background: 'rgba(0, 0, 0, 0.4)',
  border: '1px solid var(--border-amber)',
  color: '#fff',
  fontSize: '0.88rem',
  outline: 'none',
};
