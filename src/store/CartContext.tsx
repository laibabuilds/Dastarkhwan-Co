import React, { createContext, useCallback, useContext, useMemo, useState } from 'react';
import {
  BookingDraft,
  CartItem,
  Dish,
  DishAddOn,
  OrderMethod,
  PlacedOrder,
  ReservationRecord,
} from '../types';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { generateReferenceCode, getSpiceLabel } from '../utils/format';

interface AddToCartOptions {
  dish: Dish;
  portionLabel?: string;
  portionDelta?: number;
  spiceLevel?: number;
  addOns?: DishAddOn[];
  quantity?: number;
  specialInstructions?: string;
}

interface ToastMessage {
  id: number;
  text: string;
}

interface CartContextValue {
  items: CartItem[];
  cartCount: number;
  subtotal: number;
  addToCart: (options: AddToCartOptions) => void;
  updateQuantity: (cartKey: string, delta: number) => void;
  removeItem: (cartKey: string) => void;
  clearCart: () => void;

  isCartOpen: boolean;
  openCart: () => void;
  closeCart: () => void;

  isBookingOpen: boolean;
  openBooking: (prefill?: Partial<BookingDraft>) => void;
  closeBooking: () => void;
  bookingDraft: BookingDraft;
  updateBookingDraft: (patch: Partial<BookingDraft>) => void;

  activeOrder: PlacedOrder | null;
  placeDemoOrder: (params: {
    method: OrderMethod;
    branchName: string;
    customerName: string;
    phone: string;
    address?: string;
    promoCode?: string;
    discount: number;
    deliveryFee: number;
  }) => PlacedOrder;
  advanceOrderStage: () => void;
  setOrderStage: (index: number) => void;

  reservations: ReservationRecord[];
  addReservation: (record: Omit<ReservationRecord, 'id' | 'createdAt'>) => ReservationRecord;

  loyaltyPoints: number;
  addLoyaltyPoints: (pts: number) => void;

  toast: ToastMessage | null;
  dismissToast: () => void;
}

const CartContext = createContext<CartContextValue | null>(null);

const DEFAULT_DRAFT: BookingDraft = {
  date: new Date().toISOString().split('T')[0],
  guests: 2,
  zone: 'Window View',
  tableName: 'Window W1',
  time: '7:30 PM',
  addOns: [],
  fullName: '',
  phone: '',
  email: '',
  requests: '',
};

const SAMPLE_ORDER: PlacedOrder = {
  orderNumber: 'DSC-4082',
  createdAt: new Date().toISOString(),
  method: 'delivery',
  branchName: 'Gulberg III Flagship',
  customerName: 'Guest Demo Profile',
  phone: '+92 300 0000104 (Demo)',
  address: 'Demo Drop-Off: Street 14, Block K, Gulberg III, Lahore',
  promoCode: 'LAHORE10',
  items: [
    {
      cartKey: 'sample-karahi',
      dishId: 'main-1',
      slug: 'lahori-copper-mutton-karahi',
      name: 'Lahori Copper Mutton Karahi',
      image: '/src/assets/images/dish_desi_handi_bbq_1798034571952.jpg',
      basePrice: 2790,
      portionLabel: 'Regular',
      portionDelta: 0,
      spiceLabel: 'Lahori Medium',
      addOns: [{ id: 'garlic-naan', label: 'Roghni Garlic Naan', price: 240 }],
      unitPrice: 3030,
      quantity: 1,
    },
    {
      cartKey: 'sample-coldbrew',
      dishId: 'drink-2',
      slug: 'iced-cardamom-cold-brew',
      name: 'Iced Cardamom Cold Brew',
      image: '/src/assets/images/beverage_craft_chai_brew_1798034573781.jpg',
      basePrice: 720,
      portionLabel: 'Chilled Coupe / Glass',
      portionDelta: 0,
      spiceLabel: 'No Heat (Mild)',
      addOns: [],
      unitPrice: 720,
      quantity: 2,
    },
  ],
  subtotal: 4470,
  discount: 447,
  tax: 644,
  deliveryFee: 0,
  total: 4667,
  stageIndex: 1,
  riderName: 'Salman Akhtar (Simulated)',
  riderPhone: '+92 321 0000842 (Demo)',
  riderVehicle: 'Insulated Copper-Box Bike · LHR-2026',
  estimatedMinutes: 26,
};

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useLocalStorage<CartItem[]>('dastarkhwan_cart_v2', []);
  const [bookingDraft, setBookingDraft] = useLocalStorage<BookingDraft>('dastarkhwan_booking_draft_v1', DEFAULT_DRAFT);
  const [activeOrder, setActiveOrder] = useLocalStorage<PlacedOrder | null>('dastarkhwan_active_order_v2', SAMPLE_ORDER);
  const [reservations, setReservations] = useLocalStorage<ReservationRecord[]>('dastarkhwan_reservations_v1', []);
  const [loyaltyPoints, setLoyaltyPoints] = useLocalStorage<number>('dastarkhwan_loyalty_pts_v1', 1240);

  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [toast, setToast] = useState<ToastMessage | null>(null);

  const showToast = useCallback((text: string) => {
    const id = Date.now();
    setToast({ id, text });
    window.setTimeout(() => {
      setToast((current) => (current?.id === id ? null : current));
    }, 3000);
  }, []);

  const dismissToast = useCallback(() => setToast(null), []);

  const openCart = useCallback(() => {
    setIsBookingOpen(false);
    setIsCartOpen(true);
  }, []);
  const closeCart = useCallback(() => setIsCartOpen(false), []);

  const updateBookingDraft = useCallback(
    (patch: Partial<BookingDraft>) => {
      setBookingDraft((prev) => ({ ...prev, ...patch }));
    },
    [setBookingDraft]
  );

  const openBooking = useCallback(
    (prefill?: Partial<BookingDraft>) => {
      setIsCartOpen(false);
      if (prefill) {
        setBookingDraft((prev) => ({ ...prev, ...prefill }));
      }
      setIsBookingOpen(true);
    },
    [setBookingDraft]
  );

  const closeBooking = useCallback(() => setIsBookingOpen(false), []);

  const addToCart = useCallback(
    ({
      dish,
      portionLabel,
      portionDelta = 0,
      spiceLevel,
      addOns = [],
      quantity = 1,
      specialInstructions,
    }: AddToCartOptions) => {
      const resolvedPortionLabel = portionLabel ?? dish.portions[0]?.label ?? 'Standard';
      const resolvedSpiceLabel = getSpiceLabel(spiceLevel ?? dish.spiceLevel);
      const addOnTotal = addOns.reduce((acc, a) => acc + a.price, 0);
      const unitPrice = dish.price + portionDelta + addOnTotal;
      const addOnKey = addOns
        .map((a) => a.id)
        .sort()
        .join(',');
      const cartKey = `${dish.id}|${resolvedPortionLabel}|${resolvedSpiceLabel}|${addOnKey}|${specialInstructions ?? ''}`;

      setItems((prev) => {
        const existing = prev.find((item) => item.cartKey === cartKey);
        if (existing) {
          return prev.map((item) =>
            item.cartKey === cartKey ? { ...item, quantity: item.quantity + quantity } : item
          );
        }
        return [
          ...prev,
          {
            cartKey,
            dishId: dish.id,
            slug: dish.slug,
            name: dish.name,
            image: dish.image,
            basePrice: dish.price,
            portionLabel: resolvedPortionLabel,
            portionDelta,
            spiceLabel: resolvedSpiceLabel,
            addOns,
            unitPrice,
            quantity,
            specialInstructions,
          },
        ];
      });

      showToast(`Added ${quantity} × ${dish.name} to order`);
    },
    [setItems, showToast]
  );

  const updateQuantity = useCallback(
    (cartKey: string, delta: number) => {
      setItems((prev) =>
        prev
          .map((item) =>
            item.cartKey === cartKey ? { ...item, quantity: item.quantity + delta } : item
          )
          .filter((item) => item.quantity > 0)
      );
    },
    [setItems]
  );

  const removeItem = useCallback(
    (cartKey: string) => {
      setItems((prev) => prev.filter((item) => item.cartKey !== cartKey));
    },
    [setItems]
  );

  const clearCart = useCallback(() => setItems([]), [setItems]);

  const cartCount = useMemo(
    () => items.reduce((sum, item) => sum + item.quantity, 0),
    [items]
  );

  const subtotal = useMemo(
    () => items.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0),
    [items]
  );

  const addLoyaltyPoints = useCallback(
    (pts: number) => setLoyaltyPoints((prev) => prev + pts),
    [setLoyaltyPoints]
  );

  const placeDemoOrder = useCallback(
    (params: {
      method: OrderMethod;
      branchName: string;
      customerName: string;
      phone: string;
      address?: string;
      promoCode?: string;
      discount: number;
      deliveryFee: number;
    }) => {
      const taxable = Math.max(0, subtotal - params.discount);
      const tax = Math.round(taxable * 0.16);
      const total = taxable + tax + params.deliveryFee;
      const earnedPoints = Math.max(20, Math.floor(total / 50));
      const newOrder: PlacedOrder = {
        orderNumber: generateReferenceCode('DSC'),
        createdAt: new Date().toISOString(),
        method: params.method,
        branchName: params.branchName,
        customerName: params.customerName,
        phone: params.phone,
        address: params.address,
        promoCode: params.promoCode || undefined,
        items: [...items],
        subtotal,
        discount: params.discount,
        tax,
        deliveryFee: params.deliveryFee,
        total,
        stageIndex: 0,
        riderName: params.method === 'delivery' ? 'Salman Akhtar (Simulated)' : 'Pickup Desk Host',
        riderPhone: '+92 321 0000842 (Demo)',
        riderVehicle:
          params.method === 'delivery'
            ? 'Insulated Copper-Box Bike · LHR-2026'
            : `${params.branchName} Express Counter`,
        estimatedMinutes: params.method === 'delivery' ? 36 : 20,
      };
      setActiveOrder(newOrder);
      setLoyaltyPoints((prev) => prev + earnedPoints);
      setItems([]);
      showToast(`Order ${newOrder.orderNumber} confirmed (+${earnedPoints} pts)`);
      return newOrder;
    },
    [items, setActiveOrder, setItems, setLoyaltyPoints, showToast, subtotal]
  );

  const advanceOrderStage = useCallback(() => {
    setActiveOrder((prev) => {
      if (!prev) return prev;
      const next = Math.min(4, prev.stageIndex + 1);
      return {
        ...prev,
        stageIndex: next,
        estimatedMinutes: Math.max(0, (4 - next) * 9),
      };
    });
  }, [setActiveOrder]);

  const setOrderStage = useCallback(
    (index: number) => {
      setActiveOrder((prev) => {
        if (!prev) return prev;
        const clamped = Math.max(0, Math.min(4, index));
        return {
          ...prev,
          stageIndex: clamped,
          estimatedMinutes: Math.max(0, (4 - clamped) * 9),
        };
      });
    },
    [setActiveOrder]
  );

  const addReservation = useCallback(
    (record: Omit<ReservationRecord, 'id' | 'createdAt'>) => {
      const full: ReservationRecord = {
        ...record,
        id: generateReferenceCode('TBL'),
        createdAt: new Date().toISOString(),
      };
      setReservations((prev) => [full, ...prev]);
      showToast(`Reservation ${full.id} confirmed`);
      return full;
    },
    [setReservations, showToast]
  );

  const value = useMemo(
    () => ({
      items,
      cartCount,
      subtotal,
      addToCart,
      updateQuantity,
      removeItem,
      clearCart,
      isCartOpen,
      openCart,
      closeCart,
      isBookingOpen,
      openBooking,
      closeBooking,
      bookingDraft,
      updateBookingDraft,
      activeOrder,
      placeDemoOrder,
      advanceOrderStage,
      setOrderStage,
      reservations,
      addReservation,
      loyaltyPoints,
      addLoyaltyPoints,
      toast,
      dismissToast,
    }),
    [
      items,
      cartCount,
      subtotal,
      addToCart,
      updateQuantity,
      removeItem,
      clearCart,
      isCartOpen,
      openCart,
      closeCart,
      isBookingOpen,
      openBooking,
      closeBooking,
      bookingDraft,
      updateBookingDraft,
      activeOrder,
      placeDemoOrder,
      advanceOrderStage,
      setOrderStage,
      reservations,
      addReservation,
      loyaltyPoints,
      addLoyaltyPoints,
      toast,
      dismissToast,
    ]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error('useCart must be used inside a CartProvider');
  }
  return ctx;
}
