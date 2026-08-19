-- =========================================================
-- EMBER & BEAN COFFEE HOUSE & ROASTERY - SUPABASE SCHEMA
-- =========================================================

-- Enable UUID extension
create extension if not exists "uuid-ossp";

-- 1. CATEGORIES TABLE
create table if not exists public.categories (
  id uuid primary key default uuid_generate_v4(),
  name text not null,
  slug text unique not null,
  description text,
  icon text,
  display_order int default 0,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 2. PRODUCTS TABLE
create table if not exists public.products (
  id uuid primary key default uuid_generate_v4(),
  category_id uuid references public.categories(id) on delete set null,
  name text not null,
  slug text unique not null,
  description text not null,
  price decimal(10,2) not null,
  image_url text not null,
  roast_level text check (roast_level in ('Light', 'Medium', 'Dark', 'Espresso Blend', 'N/A')),
  origin text,
  altitude text,
  process text,
  tasting_notes text[] default '{}',
  is_popular boolean default false,
  is_seasonal boolean default false,
  is_vegan boolean default false,
  is_gluten_free boolean default false,
  calories int,
  stock int default 100,
  rating decimal(3,2) default 4.9,
  reviews_count int default 0,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 3. ORDERS TABLE
create table if not exists public.orders (
  id uuid primary key default uuid_generate_v4(),
  order_number text unique not null,
  customer_name text not null,
  customer_email text not null,
  customer_phone text not null,
  order_type text check (order_type in ('pickup', 'delivery', 'dine_in')) not null,
  status text check (status in ('pending', 'brewing', 'ready', 'out_for_delivery', 'completed', 'cancelled')) default 'brewing',
  delivery_address text,
  table_number text,
  pickup_time text,
  subtotal decimal(10,2) not null,
  discount decimal(10,2) default 0.00,
  delivery_fee decimal(10,2) default 0.00,
  tax decimal(10,2) not null,
  total_amount decimal(10,2) not null,
  payment_method text default 'credit_card',
  notes text,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 4. ORDER ITEMS TABLE
create table if not exists public.order_items (
  id uuid primary key default uuid_generate_v4(),
  order_id uuid references public.orders(id) on delete cascade not null,
  product_id uuid references public.products(id) on delete set null,
  product_name text not null,
  price decimal(10,2) not null,
  quantity int not null default 1,
  size text,
  milk_choice text,
  temperature text,
  sweetness text,
  extra_shots int default 0,
  grind_type text,
  item_total decimal(10,2) not null,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 5. RESERVATIONS TABLE
create table if not exists public.reservations (
  id uuid primary key default uuid_generate_v4(),
  reservation_code text unique not null,
  name text not null,
  email text not null,
  phone text not null,
  guests int not null,
  reservation_date date not null,
  reservation_time text not null,
  seating_area text not null,
  special_requests text,
  status text check (status in ('confirmed', 'pending', 'cancelled')) default 'confirmed',
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 6. REVIEWS TABLE
create table if not exists public.reviews (
  id uuid primary key default uuid_generate_v4(),
  product_id uuid references public.products(id) on delete cascade,
  author_name text not null,
  rating int check (rating >= 1 and rating <= 5) not null,
  comment text not null,
  favorite_item text,
  is_verified boolean default true,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 7. NEWSLETTER TABLE
create table if not exists public.newsletter_subscribers (
  id uuid primary key default uuid_generate_v4(),
  email text unique not null,
  discount_code text default 'EMBER15',
  subscribed_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Row Level Security (RLS)
alter table public.categories enable row level security;
alter table public.products enable row level security;
alter table public.orders enable row level security;
alter table public.order_items enable row level security;
alter table public.reservations enable row level security;
alter table public.reviews enable row level security;
alter table public.newsletter_subscribers enable row level security;

-- Public Read Access Policies
create policy "Allow public read categories" on public.categories for select using (true);
create policy "Allow public read products" on public.products for select using (true);
create policy "Allow public read reviews" on public.reviews for select using (true);

-- Public Insert Policies (For Customers placing orders, reservations, reviews, newsletter)
create policy "Allow public insert orders" on public.orders for insert with check (true);
create policy "Allow public read own order" on public.orders for select using (true);
create policy "Allow public insert order items" on public.order_items for insert with check (true);
create policy "Allow public read order items" on public.order_items for select using (true);
create policy "Allow public insert reservations" on public.reservations for insert with check (true);
create policy "Allow public insert reviews" on public.reviews for insert with check (true);
create policy "Allow public insert newsletter" on public.newsletter_subscribers for insert with check (true);

-- Initial Seed Data
insert into public.categories (name, slug, description, icon, display_order) values
  ('Signature Espresso', 'signature-espresso', 'Precision-pulled single origin & house blend espresso drinks', 'Coffee', 1),
  ('Single Origin Pour-Over', 'pour-over', 'Hand-poured micro-lot beans extracted for exquisite tasting notes', 'Flame', 2),
  ('Cold Brew & Nitro', 'cold-brew', 'Slow-steeped for 18 hours for silkiness and rich natural sweetness', 'Zap', 3),
  ('Artisanal Teas & Elixirs', 'teas', 'Direct-sourced ceremonial matcha, chai, and herbal infusions', 'Leaf', 4),
  ('Fresh Bakery & Pastries', 'bakery', 'Baked fresh every sunrise by our master in-house pastry chef', 'Cookie', 5),
  ('Whole Bean Bags & Gear', 'beans', 'Freshly roasted whole beans shipped or packed in nitrogen valve bags', 'Package', 6)
on conflict (slug) do nothing;
