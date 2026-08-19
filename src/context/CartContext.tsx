'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { CartItem, CartItemModifier, Product, Order, OrderType, OrderCustomerInfo } from '@/types';
import { dbService } from '@/lib/dbService';

interface CartContextType {
  items: CartItem[];
  addItem: (product: Product, modifiers: CartItemModifier, quantity?: number) => void;
  removeItem: (itemId: string) => void;
  updateQuantity: (itemId: string, newQty: number) => void;
  clearCart: () => void;
  isCartOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
  selectedProductForModal: Product | null;
  openProductModal: (product: Product) => void;
  closeProductModal: () => void;
  orderType: OrderType;
  setOrderType: (type: OrderType) => void;
  couponCode: string;
  discountPercentage: number;
  applyCoupon: (code: string) => { success: boolean; message: string };
  removeCoupon: () => void;
  subtotal: number;
  discountAmount: number;
  deliveryFee: number;
  tax: number;
  total: number;
  totalItemsCount: number;
  activeOrder: Order | null;
  setActiveOrder: (order: Order | null) => void;
  isOrderTrackerOpen: boolean;
  openOrderTracker: (order?: Order) => void;
  closeOrderTracker: () => void;
  placeOrder: (customerInfo: OrderCustomerInfo) => Promise<Order>;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

const LOCAL_STORAGE_CART_KEY = 'ember_cart_items';
const LOCAL_STORAGE_ACTIVE_ORDER_KEY = 'ember_active_order';

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [items, setItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState<boolean>(false);
  const [selectedProductForModal, setSelectedProductForModal] = useState<Product | null>(null);
  const [orderType, setOrderType] = useState<OrderType>('pickup');
  const [couponCode, setCouponCode] = useState<string>('');
  const [discountPercentage, setDiscountPercentage] = useState<number>(0);
  const [activeOrder, setActiveOrder] = useState<Order | null>(null);
  const [isOrderTrackerOpen, setIsOrderTrackerOpen] = useState<boolean>(false);
  const [isLoaded, setIsLoaded] = useState<boolean>(false);

  // Load initial cart and active order from localStorage
  useEffect(() => {
    try {
      const savedCart = localStorage.getItem(LOCAL_STORAGE_CART_KEY);
      if (savedCart) {
        setItems(JSON.parse(savedCart));
      }
      const savedOrder = localStorage.getItem(LOCAL_STORAGE_ACTIVE_ORDER_KEY);
      if (savedOrder) {
        setActiveOrder(JSON.parse(savedOrder));
      }
    } catch (e) {
      console.error('Error loading cart state from localStorage:', e);
    } finally {
      setIsLoaded(true);
    }
  }, []);

  // Save cart to localStorage
  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem(LOCAL_STORAGE_CART_KEY, JSON.stringify(items));
    }
  }, [items, isLoaded]);

  // Save active order to localStorage
  useEffect(() => {
    if (isLoaded) {
      if (activeOrder) {
        localStorage.setItem(LOCAL_STORAGE_ACTIVE_ORDER_KEY, JSON.stringify(activeOrder));
      } else {
        localStorage.removeItem(LOCAL_STORAGE_ACTIVE_ORDER_KEY);
      }
    }
  }, [activeOrder, isLoaded]);

  // Compute item unit price based on modifiers
  const calculateItemUnitPrice = (product: Product, modifiers: CartItemModifier): number => {
    let price = product.price;

    // Size modifier
    if (modifiers.size === '12oz') price += 0.60;
    if (modifiers.size === '16oz') price += 1.20;
    if (modifiers.size === '500g') price = product.price * 1.85;
    if (modifiers.size === '1kg') price = product.price * 3.5;

    // Milk modifier
    if (modifiers.milkChoice && ['Oat Milk', 'Almond Milk', 'Coconut Milk'].includes(modifiers.milkChoice)) {
      price += 0.75;
    }

    // Extra shots
    if (modifiers.extraShots && modifiers.extraShots > 0) {
      price += modifiers.extraShots * 1.00;
    }

    return Number(price.toFixed(2));
  };

  const addItem = (product: Product, modifiers: CartItemModifier, quantity: number = 1) => {
    const unitPrice = calculateItemUnitPrice(product, modifiers);
    const totalPrice = Number((unitPrice * quantity).toFixed(2));

    // Check if matching item exists
    const existingIndex = items.findIndex(
      (item) =>
        item.product.id === product.id &&
        item.modifiers.size === modifiers.size &&
        item.modifiers.milkChoice === modifiers.milkChoice &&
        item.modifiers.temperature === modifiers.temperature &&
        item.modifiers.extraShots === modifiers.extraShots &&
        item.modifiers.sweetness === modifiers.sweetness &&
        item.modifiers.grindType === modifiers.grindType
    );

    if (existingIndex > -1) {
      const updated = [...items];
      const current = updated[existingIndex];
      const newQty = current.quantity + quantity;
      updated[existingIndex] = {
        ...current,
        quantity: newQty,
        totalPrice: Number((current.unitPrice * newQty).toFixed(2)),
      };
      setItems(updated);
    } else {
      const newItem: CartItem = {
        id: `cart-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`,
        product,
        quantity,
        modifiers,
        unitPrice,
        totalPrice,
      };
      setItems((prev) => [...prev, newItem]);
    }

    setIsCartOpen(true);
  };

  const removeItem = (itemId: string) => {
    setItems((prev) => prev.filter((item) => item.id !== itemId));
  };

  const updateQuantity = (itemId: string, newQty: number) => {
    if (newQty <= 0) {
      removeItem(itemId);
      return;
    }
    setItems((prev) =>
      prev.map((item) => {
        if (item.id === itemId) {
          return {
            ...item,
            quantity: newQty,
            totalPrice: Number((item.unitPrice * newQty).toFixed(2)),
          };
        }
        return item;
      })
    );
  };

  const clearCart = () => {
    setItems([]);
    setCouponCode('');
    setDiscountPercentage(0);
  };

  const openCart = () => setIsCartOpen(true);
  const closeCart = () => setIsCartOpen(false);

  const openProductModal = (product: Product) => setSelectedProductForModal(product);
  const closeProductModal = () => setSelectedProductForModal(null);

  const applyCoupon = (code: string): { success: boolean; message: string } => {
    const cleanCode = code.trim().toUpperCase();
    if (cleanCode === 'EMBER15' || cleanCode === 'WELCOME10' || cleanCode === 'AROMA20') {
      const pct = cleanCode === 'AROMA20' ? 20 : cleanCode === 'EMBER15' ? 15 : 10;
      setCouponCode(cleanCode);
      setDiscountPercentage(pct);
      return { success: true, message: `Coupon applied: ${pct}% discount!` };
    }
    return { success: false, message: 'Invalid promo code. Try "EMBER15" or "AROMA20".' };
  };

  const removeCoupon = () => {
    setCouponCode('');
    setDiscountPercentage(0);
  };

  // Financial calculations
  const subtotal = Number(items.reduce((sum, item) => sum + item.totalPrice, 0).toFixed(2));
  const discountAmount = Number(((subtotal * discountPercentage) / 100).toFixed(2));
  const deliveryFee = orderType === 'delivery' && subtotal > 0 ? (subtotal > 35 ? 0.0 : 3.99) : 0.0;
  const taxableAmount = Math.max(0, subtotal - discountAmount);
  const tax = Number((taxableAmount * 0.0825).toFixed(2)); // 8.25% sales tax
  const total = Number((taxableAmount + deliveryFee + tax).toFixed(2));
  const totalItemsCount = items.reduce((sum, item) => sum + item.quantity, 0);

  const openOrderTracker = (order?: Order) => {
    if (order) setActiveOrder(order);
    setIsOrderTrackerOpen(true);
  };

  const closeOrderTracker = () => setIsOrderTrackerOpen(false);

  const placeOrder = async (customerInfo: OrderCustomerInfo): Promise<Order> => {
    const orderNumber = `EB-${Math.floor(100000 + Math.random() * 900000)}`;

    const orderItemsPayload = items.map((item) => ({
      id: item.id,
      product_id: item.product.id,
      product_name: item.product.name,
      price: item.unitPrice,
      quantity: item.quantity,
      size: item.modifiers.size,
      milk_choice: item.modifiers.milkChoice,
      temperature: item.modifiers.temperature,
      sweetness: item.modifiers.sweetness,
      extra_shots: item.modifiers.extraShots,
      grind_type: item.modifiers.grindType,
      item_total: item.totalPrice,
    }));

    const orderPayload: Omit<Order, 'id' | 'created_at'> = {
      order_number: orderNumber,
      customer_name: customerInfo.name,
      customer_email: customerInfo.email,
      customer_phone: customerInfo.phone,
      order_type: customerInfo.orderType,
      status: 'brewing',
      delivery_address: customerInfo.deliveryAddress,
      table_number: customerInfo.tableNumber,
      pickup_time: customerInfo.pickupTime || 'In ~10-15 mins',
      subtotal,
      discount: discountAmount,
      delivery_fee: deliveryFee,
      tax,
      total_amount: total,
      payment_method: 'credit_card',
      notes: customerInfo.notes,
      items: orderItemsPayload,
    };

    const savedOrder = await dbService.createOrder(orderPayload);
    setActiveOrder(savedOrder);
    clearCart();
    setIsCartOpen(false);
    setIsOrderTrackerOpen(true);
    return savedOrder;
  };

  return (
    <CartContext.Provider
      value={{
        items,
        addItem,
        removeItem,
        updateQuantity,
        clearCart,
        isCartOpen,
        openCart,
        closeCart,
        selectedProductForModal,
        openProductModal,
        closeProductModal,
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
        activeOrder,
        setActiveOrder,
        isOrderTrackerOpen,
        openOrderTracker,
        closeOrderTracker,
        placeOrder,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = (): CartContextType => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};
