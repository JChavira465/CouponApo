"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useCart } from "@/context/CartContext";
import { getStoreById } from "@/lib/data/stores";
import { getCategoryQuickSuggestions } from "@/lib/data/products";
import { ShoppingListItem } from "@/lib/types";
import ListItemRow from "@/components/ListItemRow";

function newItem(): ShoppingListItem {
  return {
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    query: "",
    quantity: 1,
  };
}

export default function ShoppingListPage() {
  const router = useRouter();
  const { storeId, items, setItems, hydrated } = useCart();
  const [rows, setRows] = useState<ShoppingListItem[]>([]);

  useEffect(() => {
    if (!hydrated) return;
    setRows(items.length > 0 ? items : [newItem(), newItem(), newItem()]);
  }, [hydrated, items]);

  useEffect(() => {
    if (hydrated && !storeId) {
      router.replace("/store");
    }
  }, [hydrated, storeId, router]);

  const store = storeId ? getStoreById(storeId) : undefined;
  const suggestions = getCategoryQuickSuggestions();

  function updateRow(next: ShoppingListItem) {
    setRows((prev) => prev.map((r) => (r.id === next.id ? next : r)));
  }

  function removeRow(id: string) {
    setRows((prev) => prev.filter((r) => r.id !== id));
  }

  function addRow() {
    setRows((prev) => [...prev, newItem()]);
  }

  function addSuggestion(term: string) {
    setRows((prev) => {
      const emptyIndex = prev.findIndex((r) => r.query.trim() === "");
      if (emptyIndex >= 0) {
        const copy = [...prev];
        copy[emptyIndex] = { ...copy[emptyIndex], query: term };
        return copy;
      }
      return [...prev, { ...newItem(), query: term }];
    });
  }

  function handleSubmit() {
    const cleaned = rows.filter((r) => r.query.trim().length > 0);
    setItems(cleaned);
    router.push("/results");
  }

  if (!store) return null;

  const validCount = rows.filter((r) => r.query.trim().length > 0).length;

  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm font-medium text-brand-600">Shopping at {store.name}</p>
        <h1 className="text-2xl font-bold text-gray-900">What's on your list?</h1>
        <p className="mt-1 text-gray-600">
          Type items in plain English — we'll match them to the best deal in the store.
        </p>
      </div>

      <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
        <div className="mb-2 flex items-center justify-between text-xs font-semibold uppercase tracking-wide text-gray-400">
          <span>Item</span>
          <span className="mr-10">Qty</span>
        </div>
        <div className="space-y-3">
          {rows.map((row) => (
            <ListItemRow
              key={row.id}
              item={row}
              onChange={updateRow}
              onRemove={() => removeRow(row.id)}
              removable={rows.length > 1}
            />
          ))}
        </div>
        <button
          type="button"
          onClick={addRow}
          className="mt-4 text-sm font-medium text-brand-600 hover:text-brand-700"
        >
          + Add another item
        </button>
      </div>

      <div>
        <p className="mb-2 text-sm font-medium text-gray-500">Quick add</p>
        <div className="flex flex-wrap gap-2">
          {suggestions.map((term) => (
            <button
              key={term}
              type="button"
              onClick={() => addSuggestion(term)}
              className="rounded-full border border-gray-300 bg-white px-3 py-1 text-xs text-gray-700 transition hover:border-brand-400 hover:text-brand-700"
            >
              {term}
            </button>
          ))}
        </div>
      </div>

      <button
        type="button"
        disabled={validCount === 0}
        onClick={handleSubmit}
        className="w-full rounded-lg bg-brand-600 px-6 py-3 text-base font-semibold text-white shadow-sm transition hover:bg-brand-700 disabled:cursor-not-allowed disabled:opacity-40"
      >
        Get My Savings Plan ({validCount} item{validCount === 1 ? "" : "s"})
      </button>
    </div>
  );
}
