"use client";

import { Recommendation } from "@/lib/types";

export default function ResultCard({ rec }: { rec: Recommendation }) {
  if (!rec.recommendedProduct || !rec.matchedProduct) {
    return (
      <div className="rounded-xl border border-dashed border-gray-300 bg-gray-50 p-5">
        <p className="font-semibold text-gray-700">
          &ldquo;{rec.requestedItem}&rdquo; — no match found
        </p>
        <p className="mt-1 text-sm text-gray-500">{rec.reasons[0]}</p>
      </div>
    );
  }

  const { recommendedProduct } = rec;

  return (
    <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-gray-400">
            You asked for &ldquo;{rec.requestedItem}&rdquo; · qty {rec.quantity}
          </p>
          <h3 className="mt-1 text-lg font-semibold text-gray-900">
            {recommendedProduct.name}
            <span className="ml-2 rounded-full bg-gray-100 px-2 py-0.5 text-xs font-medium text-gray-600">
              {recommendedProduct.brand === "store" ? "Store brand" : "Name brand"}
            </span>
            {rec.substituted && (
              <span className="ml-2 rounded-full bg-brand-100 px-2 py-0.5 text-xs font-medium text-brand-700">
                Swapped
              </span>
            )}
          </h3>
          <p className="text-sm text-gray-500">
            {recommendedProduct.size} · ${rec.unitPrice.toFixed(2)}/{recommendedProduct.unitLabel}
          </p>
        </div>

        <div className="text-right">
          <p className="text-sm text-gray-400 line-through">${rec.originalPrice.toFixed(2)}</p>
          <p className="text-2xl font-bold text-brand-600">${rec.finalPrice.toFixed(2)}</p>
          {rec.estimatedSavings > 0 && (
            <p className="text-sm font-medium text-emerald-600">
              Save ${rec.estimatedSavings.toFixed(2)}
            </p>
          )}
        </div>
      </div>

      {rec.dealUsed && (
        <div className="mt-3 inline-block rounded-md bg-amber-50 px-3 py-1 text-xs font-medium text-amber-800">
          🏷️ {rec.dealUsed}
        </div>
      )}

      <div className="mt-3 border-t border-gray-100 pt-3">
        <p className="text-xs font-semibold uppercase tracking-wide text-gray-400">Why this pick</p>
        <ul className="mt-1 space-y-1">
          {rec.reasons.map((reason, i) => (
            <li key={i} className="flex gap-2 text-sm text-gray-600">
              <span className="text-brand-500">•</span>
              <span>{reason}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
