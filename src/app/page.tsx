'use client';

import React, { useState } from 'react';
import { Navbar } from '@/components/Navbar';
import { Hero } from '@/components/Hero';
import { MenuSection } from '@/components/MenuSection';
import { BrewCalculator } from '@/components/BrewCalculator';
import { CoffeeQuiz } from '@/components/CoffeeQuiz';
import { ReservationSection } from '@/components/ReservationSection';
import { StorySection } from '@/components/StorySection';
import { ReviewsSection } from '@/components/ReviewsSection';
import { Footer } from '@/components/Footer';

import { ProductModal } from '@/components/ProductModal';
import { CartDrawer } from '@/components/CartDrawer';
import { OrderTrackerModal } from '@/components/OrderTrackerModal';
import { SupabaseConfigModal } from '@/components/SupabaseConfigModal';

export default function Home() {
  const [isSupabaseModalOpen, setIsSupabaseModalOpen] = useState(false);

  return (
    <main style={{ minHeight: '100vh', background: 'var(--bg-main)', position: 'relative' }}>
      {/* Navigation Header */}
      <Navbar onOpenSupabaseModal={() => setIsSupabaseModalOpen(true)} />

      {/* Atmospheric Hero Section */}
      <Hero />

      {/* Artisanal Menu & Order System */}
      <MenuSection />

      {/* Interactive Brew Lab & Timer */}
      <BrewCalculator />

      {/* Coffee Taste Finder Quiz */}
      <CoffeeQuiz />

      {/* Table & Tasting Reservations */}
      <ReservationSection />

      {/* Direct-Trade Origins & Terroir */}
      <StorySection />

      {/* Customer Community Reviews */}
      <ReviewsSection />

      {/* Footer & Newsletter */}
      <Footer />

      {/* Interactive Global Modals & Drawers */}
      <ProductModal />
      <CartDrawer />
      <OrderTrackerModal />
      <SupabaseConfigModal
        isOpen={isSupabaseModalOpen}
        onClose={() => setIsSupabaseModalOpen(false)}
      />
    </main>
  );
}
