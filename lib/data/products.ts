import { Product } from "@/lib/types";
import { stores } from "@/lib/data/stores";

interface Variant {
  size: string;
  unitCount: number;
}

interface StorePricing {
  storePrice: number;
  storeDeal?: string;
  namePrice: number;
  nameDeal?: string;
}

interface CategorySpec {
  category: string;
  storeBrandLabel: string;
  nameBrandLabel: string;
  unitLabel: string;
  aliases: string[];
  storeBrandVariant: Variant;
  nameBrandVariant: Variant;
  perStore: Record<string, StorePricing>;
}

const categorySpecs: CategorySpec[] = [
  {
    category: "milk",
    storeBrandLabel: "Whole Milk",
    nameBrandLabel: "Daisy Farms Whole Milk",
    unitLabel: "fl oz",
    aliases: ["milk", "whole milk", "dairy milk"],
    storeBrandVariant: { size: "1 gal", unitCount: 128 },
    nameBrandVariant: { size: "1 gal", unitCount: 128 },
    perStore: {
      greenvalley: { storePrice: 3.49, namePrice: 4.29, nameDeal: "amt050" },
      saverite: { storePrice: 3.29, storeDeal: "pct10", namePrice: 4.49 },
      cornerfresh: { storePrice: 3.69, namePrice: 4.19, nameDeal: "amt075" },
    },
  },
  {
    category: "eggs",
    storeBrandLabel: "Grade A Large Eggs",
    nameBrandLabel: "Happy Hen Large Eggs",
    unitLabel: "ct",
    aliases: ["eggs", "egg", "dozen eggs"],
    storeBrandVariant: { size: "12 ct", unitCount: 12 },
    nameBrandVariant: { size: "12 ct", unitCount: 12 },
    perStore: {
      greenvalley: { storePrice: 2.49, namePrice: 3.99, nameDeal: "amt100" },
      saverite: { storePrice: 2.29, namePrice: 3.79, nameDeal: "pct20" },
      cornerfresh: { storePrice: 2.69, storeDeal: "pct10", namePrice: 3.89 },
    },
  },
  {
    category: "bread",
    storeBrandLabel: "Sandwich Bread",
    nameBrandLabel: "Baker's Best Sandwich Bread",
    unitLabel: "oz",
    aliases: ["bread", "sandwich bread", "loaf of bread", "loaf"],
    storeBrandVariant: { size: "20 oz", unitCount: 20 },
    nameBrandVariant: { size: "24 oz", unitCount: 24 },
    perStore: {
      greenvalley: { storePrice: 1.99, namePrice: 3.49, nameDeal: "amt075" },
      saverite: { storePrice: 1.89, storeDeal: "pct10", namePrice: 3.29 },
      cornerfresh: { storePrice: 2.19, namePrice: 3.59, nameDeal: "amt050" },
    },
  },
  {
    category: "peanut_butter",
    storeBrandLabel: "Creamy Peanut Butter",
    nameBrandLabel: "Nutty Farms Peanut Butter",
    unitLabel: "oz",
    aliases: ["peanut butter", "pb", "peanut"],
    storeBrandVariant: { size: "16 oz", unitCount: 16 },
    nameBrandVariant: { size: "18 oz", unitCount: 18 },
    perStore: {
      greenvalley: { storePrice: 2.29, namePrice: 3.99, nameDeal: "amt100" },
      saverite: { storePrice: 2.19, namePrice: 3.79, nameDeal: "pct20" },
      cornerfresh: { storePrice: 2.49, storeDeal: "pct10", namePrice: 4.19 },
    },
  },
  {
    category: "cereal",
    storeBrandLabel: "Toasted Oats Cereal",
    nameBrandLabel: "Crunch Time Cereal",
    unitLabel: "oz",
    aliases: ["cereal", "breakfast cereal", "oats cereal"],
    storeBrandVariant: { size: "16 oz", unitCount: 16 },
    nameBrandVariant: { size: "18 oz", unitCount: 18 },
    perStore: {
      greenvalley: { storePrice: 2.99, namePrice: 4.99, nameDeal: "amt150" },
      saverite: {
        storePrice: 2.79,
        storeDeal: "pct10",
        namePrice: 4.79,
        nameDeal: "amt100",
      },
      cornerfresh: { storePrice: 3.19, namePrice: 5.19 },
    },
  },
  {
    category: "bananas",
    storeBrandLabel: "Bananas",
    nameBrandLabel: "Organic Bananas",
    unitLabel: "lb",
    aliases: ["banana", "bananas"],
    storeBrandVariant: { size: "per lb", unitCount: 1 },
    nameBrandVariant: { size: "per lb", unitCount: 1 },
    perStore: {
      greenvalley: { storePrice: 0.49, namePrice: 0.89 },
      saverite: { storePrice: 0.45, namePrice: 0.85, nameDeal: "pct10" },
      cornerfresh: { storePrice: 0.55, namePrice: 0.99 },
    },
  },
  {
    category: "chicken_breast",
    storeBrandLabel: "Chicken Breast",
    nameBrandLabel: "Premium Farms Chicken Breast",
    unitLabel: "lb",
    aliases: ["chicken", "chicken breast", "chicken breasts"],
    storeBrandVariant: { size: "per lb", unitCount: 1 },
    nameBrandVariant: { size: "per lb", unitCount: 1 },
    perStore: {
      greenvalley: { storePrice: 3.99, namePrice: 5.99, nameDeal: "pct20" },
      saverite: { storePrice: 3.79, storeDeal: "pct10", namePrice: 5.79 },
      cornerfresh: { storePrice: 4.29, namePrice: 6.29, nameDeal: "amt150" },
    },
  },
  {
    category: "pasta",
    storeBrandLabel: "Spaghetti",
    nameBrandLabel: "Bella Italia Spaghetti",
    unitLabel: "oz",
    aliases: ["pasta", "spaghetti", "noodles"],
    storeBrandVariant: { size: "16 oz", unitCount: 16 },
    nameBrandVariant: { size: "16 oz", unitCount: 16 },
    perStore: {
      greenvalley: { storePrice: 0.99, namePrice: 1.99, nameDeal: "multi3for5" },
      saverite: { storePrice: 0.89, namePrice: 1.89, nameDeal: "bogo" },
      cornerfresh: {
        storePrice: 1.09,
        storeDeal: "multi3for5",
        namePrice: 2.09,
      },
    },
  },
  {
    category: "rice",
    storeBrandLabel: "Long Grain Rice",
    nameBrandLabel: "Riceland Gold Rice",
    unitLabel: "oz",
    aliases: ["rice", "white rice", "long grain rice"],
    storeBrandVariant: { size: "32 oz", unitCount: 32 },
    nameBrandVariant: { size: "32 oz", unitCount: 32 },
    perStore: {
      greenvalley: { storePrice: 2.49, namePrice: 3.99, nameDeal: "amt100" },
      saverite: { storePrice: 2.29, storeDeal: "pct10", namePrice: 3.79 },
      cornerfresh: { storePrice: 2.69, namePrice: 4.19, nameDeal: "pct20" },
    },
  },
  {
    category: "coffee",
    storeBrandLabel: "Ground Coffee Medium Roast",
    nameBrandLabel: "Morning Peak Coffee",
    unitLabel: "oz",
    aliases: ["coffee", "ground coffee"],
    storeBrandVariant: { size: "12 oz", unitCount: 12 },
    nameBrandVariant: { size: "12 oz", unitCount: 12 },
    perStore: {
      greenvalley: { storePrice: 4.99, namePrice: 7.99, nameDeal: "amt150" },
      saverite: { storePrice: 4.79, namePrice: 7.79, nameDeal: "pct20" },
      cornerfresh: { storePrice: 5.29, storeDeal: "pct10", namePrice: 8.29 },
    },
  },
  {
    category: "butter",
    storeBrandLabel: "Salted Butter",
    nameBrandLabel: "Creamery Gold Butter",
    unitLabel: "oz",
    aliases: ["butter", "salted butter"],
    storeBrandVariant: { size: "16 oz", unitCount: 16 },
    nameBrandVariant: { size: "16 oz", unitCount: 16 },
    perStore: {
      greenvalley: { storePrice: 3.49, namePrice: 4.99, nameDeal: "amt100" },
      saverite: { storePrice: 3.29, storeDeal: "pct10", namePrice: 4.79 },
      cornerfresh: { storePrice: 3.69, namePrice: 5.19, nameDeal: "amt075" },
    },
  },
  {
    category: "cheese",
    storeBrandLabel: "Shredded Cheddar",
    nameBrandLabel: "Dairy Prime Shredded Cheddar",
    unitLabel: "oz",
    aliases: ["cheese", "shredded cheese", "cheddar"],
    storeBrandVariant: { size: "8 oz", unitCount: 8 },
    nameBrandVariant: { size: "8 oz", unitCount: 8 },
    perStore: {
      greenvalley: { storePrice: 2.49, namePrice: 3.79, nameDeal: "pct20" },
      saverite: { storePrice: 2.29, storeDeal: "pct10", namePrice: 3.59 },
      cornerfresh: { storePrice: 2.69, namePrice: 3.99, nameDeal: "amt075" },
    },
  },
  {
    category: "apples",
    storeBrandLabel: "Gala Apples",
    nameBrandLabel: "Honeycrisp Apples",
    unitLabel: "lb",
    aliases: ["apple", "apples"],
    storeBrandVariant: { size: "per lb", unitCount: 1 },
    nameBrandVariant: { size: "per lb", unitCount: 1 },
    perStore: {
      greenvalley: { storePrice: 1.29, namePrice: 2.49, nameDeal: "pct20" },
      saverite: { storePrice: 1.19, namePrice: 2.29, nameDeal: "pct10" },
      cornerfresh: { storePrice: 1.39, storeDeal: "amt050", namePrice: 2.69 },
    },
  },
  {
    category: "orange_juice",
    storeBrandLabel: "Orange Juice",
    nameBrandLabel: "Sunburst Orange Juice",
    unitLabel: "fl oz",
    aliases: ["orange juice", "oj", "juice"],
    storeBrandVariant: { size: "59 fl oz", unitCount: 59 },
    nameBrandVariant: { size: "52 fl oz", unitCount: 52 },
    perStore: {
      greenvalley: { storePrice: 2.99, namePrice: 4.49, nameDeal: "amt100" },
      saverite: { storePrice: 2.79, storeDeal: "pct10", namePrice: 4.29 },
      cornerfresh: { storePrice: 3.19, namePrice: 4.69, nameDeal: "pct20" },
    },
  },
  {
    category: "paper_towels",
    storeBrandLabel: "Paper Towels 6pk",
    nameBrandLabel: "QuickAbsorb Paper Towels 6pk",
    unitLabel: "roll",
    aliases: ["paper towels", "paper towel", "towels"],
    storeBrandVariant: { size: "6 rolls", unitCount: 6 },
    nameBrandVariant: { size: "6 rolls", unitCount: 6 },
    perStore: {
      greenvalley: { storePrice: 6.99, namePrice: 9.99, nameDeal: "amt150" },
      saverite: {
        storePrice: 6.49,
        storeDeal: "pct10",
        namePrice: 9.49,
        nameDeal: "amt100",
      },
      cornerfresh: { storePrice: 7.29, namePrice: 10.49 },
    },
  },
];

function buildProducts(): Product[] {
  const list: Product[] = [];
  for (const spec of categorySpecs) {
    for (const store of stores) {
      const pricing = spec.perStore[store.id];
      if (!pricing) continue;

      list.push({
        id: `${store.id}-${spec.category}-store`,
        storeId: store.id,
        category: spec.category,
        name: spec.storeBrandLabel,
        brand: "store",
        size: spec.storeBrandVariant.size,
        unitCount: spec.storeBrandVariant.unitCount,
        unitLabel: spec.unitLabel,
        price: pricing.storePrice,
        dealId: pricing.storeDeal,
        aliases: spec.aliases,
      });

      list.push({
        id: `${store.id}-${spec.category}-name`,
        storeId: store.id,
        category: spec.category,
        name: spec.nameBrandLabel,
        brand: "name",
        size: spec.nameBrandVariant.size,
        unitCount: spec.nameBrandVariant.unitCount,
        unitLabel: spec.unitLabel,
        price: pricing.namePrice,
        dealId: pricing.nameDeal,
        aliases: spec.aliases,
      });
    }
  }
  return list;
}

export const products: Product[] = buildProducts();

export function getProductsByStore(storeId: string): Product[] {
  return products.filter((p) => p.storeId === storeId);
}

export const allCategories: string[] = Array.from(
  new Set(categorySpecs.map((c) => c.category))
);

export function getCategoryQuickSuggestions(): string[] {
  return categorySpecs.map((c) => c.aliases[0]);
}
