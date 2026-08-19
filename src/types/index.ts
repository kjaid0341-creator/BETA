export interface Category {
  id: string;
  name: string;
  slug: string;
  description: string;
  icon: string;
  display_order: number;
}

export interface Product {
  id: string;
  category_id: string;
  name: string;
  slug: string;
  description: string;
  price: number;
  image_url: string;
  roast_level?: 'Light' | 'Medium' | 'Dark' | 'Espresso Blend' | 'N/A';
  origin?: string;
  altitude?: string;
  process?: string;
  tasting_notes: string[];
  is_popular?: boolean;
  is_seasonal?: boolean;
  is_vegan?: boolean;
  is_gluten_free?: boolean;
  calories?: number;
  stock: number;
  rating: number;
  reviews_count: number;
}

export interface CartItemModifier {
  size: '8oz' | '12oz' | '16oz' | '250g' | '500g' | '1kg';
  milkChoice?: string;
  temperature?: 'Hot' | 'Iced';
  extraShots: number;
  sweetness?: '0%' | '25%' | '50%' | '100%';
  grindType?: 'Whole Bean' | 'French Press (Coarse)' | 'V60 / Filter (Medium)' | 'Espresso (Fine)';
  specialInstructions?: string;
}

export interface CartItem {
  id: string; // unique item instance id
  product: Product;
  quantity: number;
  modifiers: CartItemModifier;
  unitPrice: number;
  totalPrice: number;
}

export type OrderType = 'pickup' | 'delivery' | 'dine_in';

export interface OrderCustomerInfo {
  name: string;
  email: string;
  phone: string;
  orderType: OrderType;
  pickupTime?: string;
  deliveryAddress?: string;
  tableNumber?: string;
  notes?: string;
}

export interface Order {
  id: string;
  order_number: string;
  customer_name: string;
  customer_email: string;
  customer_phone: string;
  order_type: OrderType;
  status: 'pending' | 'brewing' | 'ready' | 'out_for_delivery' | 'completed' | 'cancelled';
  delivery_address?: string;
  table_number?: string;
  pickup_time?: string;
  subtotal: number;
  discount: number;
  delivery_fee: number;
  tax: number;
  total_amount: number;
  payment_method: string;
  notes?: string;
  items?: OrderItem[];
  created_at: string;
}

export interface OrderItem {
  id: string;
  order_id?: string;
  product_id: string;
  product_name: string;
  price: number;
  quantity: number;
  size?: string;
  milk_choice?: string;
  temperature?: string;
  sweetness?: string;
  extra_shots?: number;
  grind_type?: string;
  item_total: number;
}

export interface Reservation {
  id: string;
  reservation_code: string;
  name: string;
  email: string;
  phone: string;
  guests: number;
  reservation_date: string;
  reservation_time: string;
  seating_area: string;
  special_requests?: string;
  status: 'confirmed' | 'pending' | 'cancelled';
  created_at: string;
}

export interface Review {
  id: string;
  product_id?: string;
  author_name: string;
  rating: number;
  comment: string;
  favorite_item?: string;
  is_verified: boolean;
  created_at: string;
}

export interface BrewGuide {
  id: string;
  title: string;
  method: string;
  ratio: string;
  ratioValue: number; // e.g. 15 for 1:15
  grind_size: string;
  temp: string;
  brew_time: string;
  total_seconds: number;
  steps: {
    time: string;
    seconds: number;
    title: string;
    instruction: string;
  }[];
  icon: string;
}
