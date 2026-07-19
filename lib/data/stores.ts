import { Store } from "@/lib/types";

export const stores: Store[] = [
  {
    id: "greenvalley",
    name: "GreenValley Market",
    tagline: "Everyday low prices on fresh groceries",
    accent: "emerald",
  },
  {
    id: "saverite",
    name: "SaveRite Grocers",
    tagline: "Deep discounts and weekly member deals",
    accent: "sky",
  },
  {
    id: "cornerfresh",
    name: "Corner Fresh Foods",
    tagline: "Neighborhood store, quality picks",
    accent: "amber",
  },
];

export function getStoreById(id: string): Store | undefined {
  return stores.find((s) => s.id === id);
}
