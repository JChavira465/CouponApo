export interface Store {
  id: string;
  name: string;
  tagline: string;
  accent: string; // tailwind color class suffix, e.g. "emerald"
}

export type DealType = "percent_off" | "amount_off" | "bogo" | "multi_buy";

export interface Deal {
  id: string;
  type: DealType;
  value: number; // percent_off: 0-100, amount_off: dollars off per unit,
  // bogo: n/a (uses minQty=2), multi_buy: bundle price for minQty units
  minQty?: number; // used by bogo (default 2) and multi_buy (bundle size)
  description: string;
}

export type Brand = "store" | "name";

export interface Product {
  id: string;
  storeId: string;
  category: string;
  name: string;
  brand: Brand;
  size: string; // human readable, e.g. "1 gal"
  unitCount: number; // numeric size for unit pricing, e.g. 128
  unitLabel: string; // "fl oz", "oz", "lb", "ct", "roll"
  price: number;
  dealId?: string;
  aliases: string[];
}

export interface ShoppingListItem {
  id: string;
  query: string;
  quantity: number;
}

export interface Recommendation {
  requestedItem: string;
  quantity: number;
  matchedProduct: Product | null;
  recommendedProduct: Product | null;
  originalPrice: number;
  finalPrice: number;
  unitPrice: number;
  dealUsed: string | null;
  estimatedSavings: number;
  substituted: boolean;
  reasons: string[];
}

export interface SavingsSummary {
  totalOriginal: number;
  totalFinal: number;
  totalSavings: number;
  percentSaved: number;
  itemsMatched: number;
  itemsUnmatched: number;
  dealsApplied: number;
  substitutions: number;
}
