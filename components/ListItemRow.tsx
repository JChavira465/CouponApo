"use client";

import { ShoppingListItem } from "@/lib/types";

export default function ListItemRow({
  item,
  onChange,
  onRemove,
  removable,
}: {
  item: ShoppingListItem;
  onChange: (next: ShoppingListItem) => void;
  onRemove: () => void;
  removable: boolean;
}) {
  return (
    <div className="flex items-center gap-2">
      <input
        type="text"
        value={item.query}
        onChange={(e) => onChange({ ...item, query: e.target.value })}
        placeholder="e.g. milk, eggs, chicken breast"
        className="flex-1 rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-brand-500 focus:outline-none focus:ring-1 focus:ring-brand-500"
      />
      <input
        type="number"
        min={1}
        value={item.quantity}
        onChange={(e) =>
          onChange({ ...item, quantity: Math.max(1, Number(e.target.value) || 1) })
        }
        className="w-20 rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-brand-500 focus:outline-none focus:ring-1 focus:ring-brand-500"
      />
      <button
        type="button"
        onClick={onRemove}
        disabled={!removable}
        className="rounded-lg px-2 py-2 text-gray-400 transition hover:bg-gray-100 hover:text-red-500 disabled:opacity-0"
        aria-label="Remove item"
      >
        ✕
      </button>
    </div>
  );
}
