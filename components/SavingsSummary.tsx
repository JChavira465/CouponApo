"use client";

import { SavingsSummary as SavingsSummaryType } from "@/lib/types";

export default function SavingsSummary({ summary }: { summary: SavingsSummaryType }) {
  return (
    <div className="rounded-xl bg-brand-600 p-6 text-white shadow-sm">
      <p className="text-sm font-medium text-brand-50">Your total savings</p>
      <p className="mt-1 text-4xl font-extrabold">${summary.totalSavings.toFixed(2)}</p>
      <p className="mt-1 text-brand-50">
        {summary.percentSaved.toFixed(0)}% off a ${summary.totalOriginal.toFixed(2)} cart —
        final total ${summary.totalFinal.toFixed(2)}
      </p>

      <div className="mt-5 grid grid-cols-3 gap-4 border-t border-brand-500/50 pt-4 text-center">
        <div>
          <p className="text-xl font-bold">{summary.itemsMatched}</p>
          <p className="text-xs text-brand-50">Items matched</p>
        </div>
        <div>
          <p className="text-xl font-bold">{summary.dealsApplied}</p>
          <p className="text-xs text-brand-50">Deals applied</p>
        </div>
        <div>
          <p className="text-xl font-bold">{summary.substitutions}</p>
          <p className="text-xs text-brand-50">Smart swaps</p>
        </div>
      </div>
    </div>
  );
}
