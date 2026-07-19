import { Product, Recommendation, ShoppingListItem, SavingsSummary } from "@/lib/types";
import { getProductsByStore } from "@/lib/data/products";
import { getDealById } from "@/lib/data/deals";

function round2(n: number): number {
  return Math.round(n * 100) / 100;
}

function normalize(s: string): string {
  return s.trim().toLowerCase();
}

/**
 * Finds the grocery category that best matches a free-text query by checking,
 * in order of confidence: exact alias match, partial alias match, then a raw
 * category-name match. Returns null when nothing in the store's catalog fits.
 */
function findMatchingCategory(storeProducts: Product[], query: string): string | null {
  const q = normalize(query);
  if (!q) return null;

  for (const p of storeProducts) {
    if (p.aliases.some((alias) => alias === q)) return p.category;
  }
  for (const p of storeProducts) {
    if (p.aliases.some((alias) => q.includes(alias) || alias.includes(q))) {
      return p.category;
    }
  }
  for (const p of storeProducts) {
    const readableCategory = p.category.replace(/_/g, " ");
    if (readableCategory.includes(q) || q.includes(readableCategory)) {
      return p.category;
    }
  }
  return null;
}

interface DealPriceResult {
  total: number;
  description: string | null;
}

/**
 * Applies a product's deal (if any) across the requested quantity and returns
 * the total price plus a human-readable description of what was applied.
 * BOGO and multi-buy are quantity-aware (e.g. buying 1 of a BOGO item earns no
 * discount, buying 2 does) so the math only pays out when it genuinely would.
 */
function computeDealPrice(product: Product, quantity: number): DealPriceResult {
  const base = product.price;
  const deal = getDealById(product.dealId);

  if (!deal) {
    return { total: round2(base * quantity), description: null };
  }

  switch (deal.type) {
    case "percent_off": {
      const unitPrice = base * (1 - deal.value / 100);
      return { total: round2(unitPrice * quantity), description: deal.description };
    }
    case "amount_off": {
      const unitPrice = Math.max(0, base - deal.value);
      return { total: round2(unitPrice * quantity), description: deal.description };
    }
    case "bogo": {
      const minQty = deal.minQty ?? 2;
      const pairs = Math.floor(quantity / minQty);
      const remainder = quantity % minQty;
      const payableUnits = pairs * (minQty - 1) + remainder;
      return { total: round2(payableUnits * base), description: deal.description };
    }
    case "multi_buy": {
      const minQty = deal.minQty ?? 2;
      const bundles = Math.floor(quantity / minQty);
      const remainder = quantity % minQty;
      const total = bundles * deal.value + remainder * base;
      return { total: round2(total), description: deal.description };
    }
    default:
      return { total: round2(base * quantity), description: null };
  }
}

function unitPriceOf(product: Product, dealTotal: number, quantity: number): number {
  const totalUnits = product.unitCount * quantity;
  if (totalUnits <= 0) return 0;
  return round2(dealTotal / totalUnits);
}

function brandLabel(product: Product): string {
  return product.brand === "store" ? "Store brand" : "Name brand";
}

/**
 * Builds a single explainable recommendation for one shopping-list line item:
 * finds the best-matching category in the store's catalog, prices every
 * brand/size candidate with its deal applied, picks the winner, and explains
 * why in plain language relative to the item the shopper would have grabbed
 * by default.
 */
export function recommendForItem(storeId: string, item: ShoppingListItem): Recommendation {
  const storeProducts = getProductsByStore(storeId);
  const quantity = Math.max(1, Math.floor(item.quantity) || 1);
  const category = findMatchingCategory(storeProducts, item.query);

  if (!category) {
    return {
      requestedItem: item.query,
      quantity,
      matchedProduct: null,
      recommendedProduct: null,
      originalPrice: 0,
      finalPrice: 0,
      unitPrice: 0,
      dealUsed: null,
      estimatedSavings: 0,
      substituted: false,
      reasons: [
        `No product matching "${item.query}" was found at this store. Try a simpler term like "milk", "chicken", or "paper towels".`,
      ],
    };
  }

  const candidates = storeProducts.filter((p) => p.category === category);

  // The item a shopper would grab without a strategy: the name-brand version
  // if the store carries one, since that's what's usually easiest to find and
  // most heavily marketed on shelf.
  const matchedProduct =
    candidates.find((p) => p.brand === "name") ?? candidates[0];

  const priced = candidates.map((product) => {
    const deal = computeDealPrice(product, quantity);
    return {
      product,
      total: deal.total,
      dealDescription: deal.description,
      unitPrice: unitPriceOf(product, deal.total, quantity),
    };
  });

  const winner = priced.reduce((best, current) => {
    if (current.total < best.total) return current;
    if (current.total === best.total && current.unitPrice < best.unitPrice) return current;
    return best;
  }, priced[0]);

  const matchedPriced = priced.find((p) => p.product.id === matchedProduct.id)!;

  const originalPrice = round2(matchedProduct.price * quantity);
  const finalPrice = winner.total;
  const substituted = winner.product.id !== matchedProduct.id;
  const estimatedSavings = Math.max(0, round2(originalPrice - finalPrice));

  const reasons: string[] = [];

  if (substituted) {
    const priceDiff = round2(matchedProduct.price - winner.product.price);
    if (priceDiff > 0) {
      reasons.push(
        `${brandLabel(winner.product)} "${winner.product.name}" (${winner.product.size}) costs $${priceDiff.toFixed(
          2
        )} less per package than "${matchedProduct.name}"`
      );
    } else {
      reasons.push(
        `Switched to "${winner.product.name}" (${winner.product.size}) — the deal below makes it the cheaper total even at a similar shelf price`
      );
    }
  }

  if (winner.dealDescription) {
    reasons.push(`Deal applied: ${winner.dealDescription}`);
  }

  if (winner.unitPrice < matchedPriced.unitPrice) {
    reasons.push(
      `Better value per unit: $${winner.unitPrice.toFixed(2)}/${winner.product.unitLabel} vs $${matchedPriced.unitPrice.toFixed(
        2
      )}/${matchedPriced.product.unitLabel} for "${matchedProduct.name}"`
    );
  }

  if (reasons.length === 0) {
    reasons.push(
      `"${matchedProduct.name}" was already the best available price and value for "${item.query}" at this store`
    );
  }

  return {
    requestedItem: item.query,
    quantity,
    matchedProduct,
    recommendedProduct: winner.product,
    originalPrice,
    finalPrice,
    unitPrice: winner.unitPrice,
    dealUsed: winner.dealDescription,
    estimatedSavings,
    substituted,
    reasons,
  };
}

export function buildRecommendations(
  storeId: string,
  items: ShoppingListItem[]
): Recommendation[] {
  return items
    .filter((item) => item.query.trim().length > 0)
    .map((item) => recommendForItem(storeId, item));
}

export function summarizeSavings(recommendations: Recommendation[]): SavingsSummary {
  const matched = recommendations.filter((r) => r.recommendedProduct !== null);

  const totalOriginal = round2(matched.reduce((sum, r) => sum + r.originalPrice, 0));
  const totalFinal = round2(matched.reduce((sum, r) => sum + r.finalPrice, 0));
  const totalSavings = round2(Math.max(0, totalOriginal - totalFinal));

  return {
    totalOriginal,
    totalFinal,
    totalSavings,
    percentSaved: totalOriginal > 0 ? round2((totalSavings / totalOriginal) * 100) : 0,
    itemsMatched: matched.length,
    itemsUnmatched: recommendations.length - matched.length,
    dealsApplied: matched.filter((r) => r.dealUsed !== null).length,
    substitutions: matched.filter((r) => r.substituted).length,
  };
}
