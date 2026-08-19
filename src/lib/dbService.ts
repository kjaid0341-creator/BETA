import { getSupabase } from './supabaseClient';
import { Category, Product, Order, Reservation, Review } from '@/types';
import { INITIAL_CATEGORIES, INITIAL_PRODUCTS, INITIAL_REVIEWS } from '@/data/mockData';

const LOCAL_STORAGE_ORDERS_KEY = 'ember_orders';
const LOCAL_STORAGE_RESERVATIONS_KEY = 'ember_reservations';
const LOCAL_STORAGE_REVIEWS_KEY = 'ember_reviews';
const LOCAL_STORAGE_NEWSLETTER_KEY = 'ember_newsletter';

export const dbService = {
  // 1. Fetch Categories
  async getCategories(): Promise<Category[]> {
    const supabase = getSupabase();
    if (supabase) {
      try {
        const { data, error } = await supabase
          .from('categories')
          .select('*')
          .order('display_order', { ascending: true });
        if (!error && data && data.length > 0) {
          return data as Category[];
        }
      } catch (err) {
        console.warn('Supabase getCategories error, falling back to local:', err);
      }
    }
    return INITIAL_CATEGORIES;
  },

  // 2. Fetch Products
  async getProducts(): Promise<Product[]> {
    const supabase = getSupabase();
    if (supabase) {
      try {
        const { data, error } = await supabase
          .from('products')
          .select('*')
          .order('name', { ascending: true });
        if (!error && data && data.length > 0) {
          return data as Product[];
        }
      } catch (err) {
        console.warn('Supabase getProducts error, falling back to local:', err);
      }
    }
    return INITIAL_PRODUCTS;
  },

  // 3. Create Order
  async createOrder(order: Omit<Order, 'id' | 'created_at'>): Promise<Order> {
    const newOrder: Order = {
      ...order,
      id: 'ord-' + Math.random().toString(36).substring(2, 9),
      created_at: new Date().toISOString(),
    };

    const supabase = getSupabase();
    if (supabase) {
      try {
        const { data: orderData, error: orderError } = await supabase
          .from('orders')
          .insert({
            order_number: newOrder.order_number,
            customer_name: newOrder.customer_name,
            customer_email: newOrder.customer_email,
            customer_phone: newOrder.customer_phone,
            order_type: newOrder.order_type,
            status: newOrder.status,
            delivery_address: newOrder.delivery_address,
            table_number: newOrder.table_number,
            pickup_time: newOrder.pickup_time,
            subtotal: newOrder.subtotal,
            discount: newOrder.discount,
            delivery_fee: newOrder.delivery_fee,
            tax: newOrder.tax,
            total_amount: newOrder.total_amount,
            payment_method: newOrder.payment_method,
            notes: newOrder.notes,
          })
          .select()
          .single();

        if (!orderError && orderData && newOrder.items && newOrder.items.length > 0) {
          const itemsToInsert = newOrder.items.map((item) => ({
            order_id: orderData.id,
            product_id: item.product_id,
            product_name: item.product_name,
            price: item.price,
            quantity: item.quantity,
            size: item.size,
            milk_choice: item.milk_choice,
            temperature: item.temperature,
            sweetness: item.sweetness,
            extra_shots: item.extra_shots || 0,
            grind_type: item.grind_type,
            item_total: item.item_total,
          }));

          await supabase.from('order_items').insert(itemsToInsert);
          return { ...newOrder, id: orderData.id };
        }
      } catch (err) {
        console.warn('Supabase createOrder error, saving locally:', err);
      }
    }

    // Local fallback
    if (typeof window !== 'undefined') {
      try {
        const existing = JSON.parse(localStorage.getItem(LOCAL_STORAGE_ORDERS_KEY) || '[]');
        existing.unshift(newOrder);
        localStorage.setItem(LOCAL_STORAGE_ORDERS_KEY, JSON.stringify(existing));
      } catch (e) {
        console.error('LocalStorage save error:', e);
      }
    }
    return newOrder;
  },

  // 4. Create Reservation
  async createReservation(reservation: Omit<Reservation, 'id' | 'created_at'>): Promise<Reservation> {
    const newReservation: Reservation = {
      ...reservation,
      id: 'res-' + Math.random().toString(36).substring(2, 9),
      created_at: new Date().toISOString(),
    };

    const supabase = getSupabase();
    if (supabase) {
      try {
        const { data, error } = await supabase
          .from('reservations')
          .insert({
            reservation_code: newReservation.reservation_code,
            name: newReservation.name,
            email: newReservation.email,
            phone: newReservation.phone,
            guests: newReservation.guests,
            reservation_date: newReservation.reservation_date,
            reservation_time: newReservation.reservation_time,
            seating_area: newReservation.seating_area,
            special_requests: newReservation.special_requests,
            status: newReservation.status,
          })
          .select()
          .single();

        if (!error && data) {
          return { ...newReservation, id: data.id };
        }
      } catch (err) {
        console.warn('Supabase createReservation error, saving locally:', err);
      }
    }

    if (typeof window !== 'undefined') {
      try {
        const existing = JSON.parse(localStorage.getItem(LOCAL_STORAGE_RESERVATIONS_KEY) || '[]');
        existing.unshift(newReservation);
        localStorage.setItem(LOCAL_STORAGE_RESERVATIONS_KEY, JSON.stringify(existing));
      } catch (e) {
        console.error('LocalStorage save error:', e);
      }
    }
    return newReservation;
  },

  // 5. Get Reviews
  async getReviews(): Promise<Review[]> {
    const supabase = getSupabase();
    if (supabase) {
      try {
        const { data, error } = await supabase
          .from('reviews')
          .select('*')
          .order('created_at', { ascending: false });
        if (!error && data && data.length > 0) {
          return data as Review[];
        }
      } catch (err) {
        console.warn('Supabase getReviews error, using local:', err);
      }
    }

    if (typeof window !== 'undefined') {
      try {
        const local = JSON.parse(localStorage.getItem(LOCAL_STORAGE_REVIEWS_KEY) || '[]');
        if (local.length > 0) {
          return [...local, ...INITIAL_REVIEWS];
        }
      } catch (e) {
        console.error(e);
      }
    }
    return INITIAL_REVIEWS;
  },

  // 6. Submit Review
  async createReview(review: Omit<Review, 'id' | 'created_at'>): Promise<Review> {
    const newReview: Review = {
      ...review,
      id: 'rev-' + Math.random().toString(36).substring(2, 9),
      created_at: new Date().toISOString(),
    };

    const supabase = getSupabase();
    if (supabase) {
      try {
        const { data, error } = await supabase
          .from('reviews')
          .insert({
            author_name: newReview.author_name,
            rating: newReview.rating,
            comment: newReview.comment,
            favorite_item: newReview.favorite_item,
            is_verified: newReview.is_verified,
          })
          .select()
          .single();
        if (!error && data) {
          return { ...newReview, id: data.id };
        }
      } catch (err) {
        console.warn('Supabase createReview error, storing locally:', err);
      }
    }

    if (typeof window !== 'undefined') {
      try {
        const existing = JSON.parse(localStorage.getItem(LOCAL_STORAGE_REVIEWS_KEY) || '[]');
        existing.unshift(newReview);
        localStorage.setItem(LOCAL_STORAGE_REVIEWS_KEY, JSON.stringify(existing));
      } catch (e) {
        console.error(e);
      }
    }
    return newReview;
  },

  // 7. Subscribe to Newsletter
  async subscribeNewsletter(email: string): Promise<{ success: boolean; discountCode: string }> {
    const code = 'EMBER15';
    const supabase = getSupabase();
    if (supabase) {
      try {
        await supabase.from('newsletter_subscribers').insert({
          email,
          discount_code: code,
        });
      } catch (err) {
        console.warn('Supabase newsletter subscribe error:', err);
      }
    }

    if (typeof window !== 'undefined') {
      try {
        const existing = JSON.parse(localStorage.getItem(LOCAL_STORAGE_NEWSLETTER_KEY) || '[]');
        if (!existing.includes(email)) {
          existing.push(email);
          localStorage.setItem(LOCAL_STORAGE_NEWSLETTER_KEY, JSON.stringify(existing));
        }
      } catch (e) {
        console.error(e);
      }
    }
    return { success: true, discountCode: code };
  },
};
