"use client";

import { useEffect, useMemo } from "react";
import { useRouter } from "next/navigation";
import { useCart } from "@/context/CartContext";
import { getStoreById } from "@/lib/data/stores";
import { buildRecommendations, summarizeSavings } from "@/lib/engine/recommend";
import SavingsSummary from "@/components/SavingsSummary";
import ResultCard from "@/components/ResultCard";

export default function ResultsPage() {
  const router = useRouter();
  const { storeId, items, hydrated, reset } = useCart();

  useEffect(() => {
    if (!hydrated) return;
    if (!storeId) {
      router.replace("/store");
    } else if (items.length === 0) {
      router.replace("/list");
    }
  }, [hydrated, storeId, items, router]);

  const store = storeId ? getStoreById(storeId) : undefined;

  const recommendations = useMemo(() => {
    if (!storeId || items.length === 0) return [];
    return buildRecommendations(storeId, items);
  }, [storeId, items]);

  const summary = useMemo(() => summarizeSavings(recommendations), [recommendations]);

  function handleStartOver() {
    reset();
    router.push("/store");
  }

  if (!store || recommendations.length === 0) return null;

  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm font-medium text-brand-600">{store.name}</p>
        <h1 className="text-2xl font-bold text-gray-900">Your savings plan</h1>
      </div>

      <SavingsSummary summary={summary} />

      <div className="space-y-4">
        {recommendations.map((rec, i) => (
          <ResultCard key={i} rec={rec} />
        ))}
      </div>

      <div className="flex flex-wrap gap-3 pt-2">
        <button
          type="button"
          onClick={() => router.push("/list")}
          className="rounded-lg border border-gray-300 bg-white px-5 py-2.5 text-sm font-semibold text-gray-700 transition hover:bg-gray-50"
        >
          ← Edit list
        </button>
        <button
          type="button"
          onClick={handleStartOver}
          className="rounded-lg border border-gray-300 bg-white px-5 py-2.5 text-sm font-semibold text-gray-700 transition hover:bg-gray-50"
        >
          Start over
        </button>
      </div>
    </div>
  );
}
