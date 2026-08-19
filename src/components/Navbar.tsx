'use client';

import React, { useState, useEffect } from 'react';
import { useCart } from '@/context/CartContext';
import { isSupabaseConfigured } from '@/lib/supabaseClient';
import { ShoppingBag, Flame, Database, Clock, Menu, X, Coffee, Sparkles } from 'lucide-react';

interface NavbarProps {
  onOpenSupabaseModal: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenSupabaseModal }) => {
  const { totalItemsCount, openCart, activeOrder, openOrderTracker } = useCart();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSupabaseReady, setIsSupabaseReady] = useState(false);

  useEffect(() => {
    setIsSupabaseReady(isSupabaseConfigured());
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 100,
        transition: 'all 0.3s ease',
        background: isScrolled
          ? 'rgba(10, 8, 6, 0.92)'
          : 'linear-gradient(180deg, rgba(10, 8, 6, 0.85) 0%, rgba(10, 8, 6, 0) 100%)',
        backdropFilter: isScrolled ? 'blur(16px)' : 'none',
        borderBottom: isScrolled ? '1px solid rgba(245, 158, 11, 0.2)' : '1px solid transparent',
        boxShadow: isScrolled ? '0 10px 30px rgba(0, 0, 0, 0.6)' : 'none',
      }}
    >
      <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: '80px' }}>
        {/* Brand Logo */}
        <a href="#" style={{ display: 'flex', alignItems: 'center', gap: '12px', textDecoration: 'none' }}>
          <div
            style={{
              width: '44px',
              height: '44px',
              borderRadius: '12px',
              background: 'linear-gradient(135deg, #f59e0b 0%, #b45309 100%)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 0 20px rgba(245, 158, 11, 0.4)',
              color: '#0c0a09',
            }}
          >
            <Flame size={26} strokeWidth={2.4} />
          </div>
          <div>
            <div
              style={{
                fontFamily: 'var(--font-serif)',
                fontSize: '1.35rem',
                fontWeight: 700,
                letterSpacing: '0.05em',
                color: '#fff',
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
              }}
            >
              EMBER <span style={{ color: 'var(--accent-amber)' }}>&</span> BEAN
            </div>
            <div
              style={{
                fontSize: '0.68rem',
                letterSpacing: '0.15em',
                textTransform: 'uppercase',
                color: 'var(--text-muted)',
                fontWeight: 600,
              }}
            >
              Artisanal Micro-Roastery
            </div>
          </div>
        </a>

        {/* Desktop Nav Links */}
        <nav style={{ display: 'none', alignItems: 'center', gap: '28px' }} className="desktop-nav">
          <a href="#menu" className="nav-link" style={navLinkStyle}>
            Menu & Order
          </a>
          <a href="#brew-lab" className="nav-link" style={navLinkStyle}>
            Brew Lab
          </a>
          <a href="#quiz" className="nav-link" style={navLinkStyle}>
            Taste Finder
          </a>
          <a href="#reservations" className="nav-link" style={navLinkStyle}>
            Reserve Table
          </a>
          <a href="#story" className="nav-link" style={navLinkStyle}>
            Our Story
          </a>
          <a href="#reviews" className="nav-link" style={navLinkStyle}>
            Reviews
          </a>
        </nav>

        {/* Action Controls */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          {/* Supabase Status Pill */}
          <button
            onClick={onOpenSupabaseModal}
            title="Supabase Database Status"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              padding: '6px 12px',
              borderRadius: 'var(--radius-full)',
              background: isSupabaseReady ? 'rgba(16, 185, 129, 0.12)' : 'rgba(245, 158, 11, 0.12)',
              border: `1px solid ${isSupabaseReady ? 'rgba(16, 185, 129, 0.4)' : 'rgba(245, 158, 11, 0.4)'}`,
              color: isSupabaseReady ? '#34d399' : 'var(--accent-amber-light)',
              fontSize: '0.75rem',
              fontWeight: 600,
              cursor: 'pointer',
              transition: 'var(--transition-fast)',
            }}
          >
            <Database size={13} />
            <span>{isSupabaseReady ? 'Supabase Connected' : 'Supabase (Demo Mode)'}</span>
          </button>

          {/* Active Order Tracker Button */}
          {activeOrder && (
            <button
              onClick={() => openOrderTracker(activeOrder)}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                padding: '6px 12px',
                borderRadius: 'var(--radius-full)',
                background: 'rgba(245, 158, 11, 0.2)',
                border: '1px solid var(--accent-amber)',
                color: 'var(--accent-amber-light)',
                fontSize: '0.78rem',
                fontWeight: 600,
                cursor: 'pointer',
                animation: 'pulseGlow 2s infinite ease-in-out',
              }}
            >
              <Clock size={14} />
              <span className="hide-on-mobile">Order #{activeOrder.order_number.replace('EB-', '')}</span>
            </button>
          )}

          {/* Cart Button */}
          <button
            onClick={openCart}
            aria-label="View Shopping Cart"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              padding: '10px 18px',
              borderRadius: 'var(--radius-full)',
              background: 'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)',
              color: '#0a0806',
              fontWeight: 700,
              fontSize: '0.9rem',
              boxShadow: '0 4px 14px rgba(245, 158, 11, 0.35)',
              transition: 'var(--transition-smooth)',
            }}
          >
            <ShoppingBag size={18} strokeWidth={2.4} />
            <span className="hide-on-mobile">Cart</span>
            {totalItemsCount > 0 && (
              <span
                style={{
                  background: '#0a0806',
                  color: '#fbbf24',
                  fontSize: '0.75rem',
                  fontWeight: 800,
                  width: '20px',
                  height: '20px',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginLeft: '2px',
                }}
              >
                {totalItemsCount}
              </span>
            )}
          </button>

          {/* Mobile Hamburger Menu Toggle */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="mobile-menu-btn"
            style={{
              display: 'none',
              padding: '8px',
              color: 'var(--text-primary)',
              borderRadius: '8px',
              background: 'rgba(255, 255, 255, 0.05)',
            }}
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {isMobileMenuOpen && (
        <div
          style={{
            background: 'var(--bg-surface-elevated)',
            borderBottom: '1px solid var(--border-amber)',
            padding: '20px',
            display: 'flex',
            flexDirection: 'column',
            gap: '16px',
          }}
        >
          <a
            href="#menu"
            onClick={() => setIsMobileMenuOpen(false)}
            style={{ fontSize: '1.05rem', color: 'var(--text-primary)', padding: '8px 0' }}
          >
            Menu & Order Ahead
          </a>
          <a
            href="#brew-lab"
            onClick={() => setIsMobileMenuOpen(false)}
            style={{ fontSize: '1.05rem', color: 'var(--text-primary)', padding: '8px 0' }}
          >
            Interactive Brew Lab
          </a>
          <a
            href="#quiz"
            onClick={() => setIsMobileMenuOpen(false)}
            style={{ fontSize: '1.05rem', color: 'var(--text-primary)', padding: '8px 0' }}
          >
            Coffee Taste Matcher
          </a>
          <a
            href="#reservations"
            onClick={() => setIsMobileMenuOpen(false)}
            style={{ fontSize: '1.05rem', color: 'var(--text-primary)', padding: '8px 0' }}
          >
            Table Reservations
          </a>
          <a
            href="#story"
            onClick={() => setIsMobileMenuOpen(false)}
            style={{ fontSize: '1.05rem', color: 'var(--text-primary)', padding: '8px 0' }}
          >
            Our Roastery Story
          </a>
          <a
            href="#reviews"
            onClick={() => setIsMobileMenuOpen(false)}
            style={{ fontSize: '1.05rem', color: 'var(--text-primary)', padding: '8px 0' }}
          >
            Customer Reviews
          </a>
        </div>
      )}

      <style jsx>{`
        @media (min-width: 992px) {
          .desktop-nav {
            display: flex !important;
          }
        }
        @media (max-width: 991px) {
          .mobile-menu-btn {
            display: flex !important;
          }
        }
        @media (max-width: 640px) {
          .hide-on-mobile {
            display: none;
          }
        }
      `}</style>
    </header>
  );
};

const navLinkStyle: React.CSSProperties = {
  fontSize: '0.92rem',
  fontWeight: 500,
  color: 'var(--text-secondary)',
  transition: 'all 0.2s ease',
  position: 'relative',
};
