import { Deal } from "@/lib/types";

// A small library of reusable deal templates, referenced by id from products.ts.
export const deals: Deal[] = [
  {
    id: "pct10",
    type: "percent_off",
    value: 10,
    description: "10% off",
  },
  {
    id: "pct20",
    type: "percent_off",
    value: 20,
    description: "20% off this week",
  },
  {
    id: "pct25club",
    type: "percent_off",
    value: 25,
    description: "25% off with member club card",
  },
  {
    id: "amt050",
    type: "amount_off",
    value: 0.5,
    description: "$0.50 off coupon",
  },
  {
    id: "amt075",
    type: "amount_off",
    value: 0.75,
    description: "$0.75 off coupon",
  },
  {
    id: "amt100",
    type: "amount_off",
    value: 1.0,
    description: "$1.00 off coupon",
  },
  {
    id: "amt150",
    type: "amount_off",
    value: 1.5,
    description: "$1.50 off coupon",
  },
  {
    id: "bogo",
    type: "bogo",
    value: 0,
    minQty: 2,
    description: "Buy 1, get 1 free",
  },
  {
    id: "multi3for5",
    type: "multi_buy",
    value: 5,
    minQty: 3,
    description: "3 for $5.00",
  },
  {
    id: "multi2for4",
    type: "multi_buy",
    value: 4,
    minQty: 2,
    description: "2 for $4.00",
  },
];

export function getDealById(id?: string): Deal | undefined {
  if (!id) return undefined;
  return deals.find((d) => d.id === id);
}
