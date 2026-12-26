export type MenuCategory =
  | 'Curated Deals'
  | 'Starters'
  | 'Mains'
  | 'Sides & Breads'
  | 'Desserts'
  | 'Drinks & Mocktails';

export type DietaryTag =
  | 'Halal'
  | 'Vegan'
  | 'Vegetarian'
  | 'Spicy'
  | 'Gluten-Free'
  | "Chef's Pick"
  | 'Deal';

export type SpiceLevel = 0 | 1 | 2 | 3;

export interface DishPortion {
  id: string;
  label: string;
  servingNote: string;
  priceDelta: number;
}

export interface DishAddOn {
  id: string;
  label: string;
  price: number;
}

export interface Dish {
  id: string;
  slug: string;
  name: string;
  urduSubtitle?: string;
  category: MenuCategory;
  price: number; // Base price in PKR
  originalPrice?: number; // Optional strikethrough for Curated Deals
  image: string;
  imageAlt: string;
  imagePosition?: string; // Distinct focal framing per card
  imageScale?: number;
  imageFilter?: string;
  shortDescription: string;
  fullDescription: string;
  ingredients: string[];
  dietary: DietaryTag[];
  spiceLevel: SpiceLevel;
  prepMinutes: number;
  servingSize: string; // e.g., "Serves 2"
  featured?: boolean;
  has3dPreview?: boolean;
  popularScore: number;
  collection: 'deals' | 'desi' | 'modern' | 'drinks';
  portions: DishPortion[];
  addOns: DishAddOn[];
  allergens: string[];
  prepNotes: string;
  shelfLife: string;
  servingTemp: string;
}

export interface CartItem {
  cartKey: string;
  dishId: string;
  slug: string;
  name: string;
  image: string;
  basePrice: number;
  portionLabel: string;
  portionDelta: number;
  spiceLabel: string;
  addOns: DishAddOn[];
  unitPrice: number;
  quantity: number;
  specialInstructions?: string;
}

export type OrderMethod = 'delivery' | 'pickup';

export interface PlacedOrder {
  orderNumber: string;
  createdAt: string;
  method: OrderMethod;
  branchName: string;
  customerName: string;
  phone: string;
  address?: string;
  promoCode?: string;
  items: CartItem[];
  subtotal: number;
  discount: number;
  tax: number;
  deliveryFee: number;
  total: number;
  stageIndex: number;
  riderName: string;
  riderPhone: string;
  riderVehicle: string;
  estimatedMinutes: number;
}

export interface BookingDraft {
  date: string;
  guests: number;
  zone: string;
  tableName: string;
  time: string;
  addOns: string[];
  fullName: string;
  phone: string;
  email: string;
  requests: string;
}

export interface ReservationRecord {
  id: string;
  date: string;
  time: string;
  guests: number;
  zone: string;
  tableName?: string;
  branch: string;
  fullName: string;
  email: string;
  phone: string;
  occasion: string;
  addOns?: string[];
  requests: string;
  createdAt: string;
}

export interface FloorTable {
  id: string;
  name: string;
  seats: number;
  viewDescription: string;
  x: number; // % inside floor map
  y: number; // % inside floor map
  shape: 'round' | 'rect' | 'booth' | 'counter';
  availableSlots: string[];
}

export interface FloorZone {
  id: string;
  name: 'Window View' | 'Rooftop Lounge' | 'Private Booth' | "Chef's Counter";
  tagline: string;
  ambientNote: string;
  tables: FloorTable[];
}

export interface KitchenStation {
  id: string;
  name: string;
  activity: string;
  chefLead: string;
  batchCode: string;
  remainingSeconds: number;
  totalSeconds: number;
  freshnessScore: string;
  freshnessStatus: 'Peak Freshness' | 'In Progress' | 'Resting & Infusing' | 'Final Tempering';
  temperature: string;
  qualityChecks: { label: string; verified: boolean }[];
  notes: string;
  image: string;
}

export interface BranchLocation {
  id: string;
  name: string;
  district: string;
  address: string;
  hours: string;
  phone: string;
  parking: string;
  seating: string;
  features: string[];
  image: string;
  mapCoords: { x: number; y: number };
}
