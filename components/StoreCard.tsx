"use client";

import { Store } from "@/lib/types";

const accentClasses: Record<string, string> = {
  emerald: "border-emerald-200 hover:border-emerald-400 bg-emerald-50",
  sky: "border-sky-200 hover:border-sky-400 bg-sky-50",
  amber: "border-amber-200 hover:border-amber-400 bg-amber-50",
};

const dotClasses: Record<string, string> = {
  emerald: "bg-emerald-500",
  sky: "bg-sky-500",
  amber: "bg-amber-500",
};

export default function StoreCard({
  store,
  selected,
  onSelect,
}: {
  store: Store;
  selected: boolean;
  onSelect: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onSelect}
      className={`w-full rounded-xl border-2 p-5 text-left shadow-sm transition ${
        accentClasses[store.accent] ?? "border-gray-200 bg-white"
      } ${selected ? "ring-2 ring-brand-600" : ""}`}
    >
      <div className="flex items-center gap-3">
        <span className={`h-3 w-3 rounded-full ${dotClasses[store.accent] ?? "bg-gray-400"}`} />
        <h3 className="text-lg font-semibold text-gray-900">{store.name}</h3>
      </div>
      <p className="mt-2 text-sm text-gray-600">{store.tagline}</p>
    </button>
  );
}
