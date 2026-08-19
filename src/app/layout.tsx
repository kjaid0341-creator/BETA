import type { Metadata, Viewport } from 'next';
import './globals.css';
import { CartProvider } from '@/context/CartContext';

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  themeColor: '#0a0806',
};

export const metadata: Metadata = {
  title: 'Ember & Bean | Artisanal Specialty Coffee House & Micro-Roastery',
  description:
    'Experience small-batch specialty coffee, precision pour-overs, cold-brewed elixirs, and fresh bakery pastries roasted in micro-lots within 48 hours.',
  keywords: [
    'Specialty Coffee',
    'Next.js Coffee Shop',
    'Supabase Coffee App',
    'Pour Over',
    'Single Origin',
    'Micro Roastery',
    'Gesha Coffee',
    'Cold Brew',
  ],
  authors: [{ name: 'Ember & Bean Artisans' }],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body>
        <CartProvider>{children}</CartProvider>
      </body>
    </html>
  );
}
