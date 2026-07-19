"use client";

import { useRouter } from "next/navigation";
import { stores } from "@/lib/data/stores";
import { useCart } from "@/context/CartContext";
import StoreCard from "@/components/StoreCard";

export default function StorePickerPage() {
  const router = useRouter();
  const { storeId, setStoreId } = useCart();

  function handleSelect(id: string) {
    setStoreId(id);
    router.push("/list");
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Choose your store</h1>
        <p className="mt-1 text-gray-600">
          Prices, coupons, and deals are matched to the store you pick.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        {stores.map((store) => (
          <StoreCard
            key={store.id}
            store={store}
            selected={storeId === store.id}
            onSelect={() => handleSelect(store.id)}
          />
        ))}
      </div>
    </div>
  );
}
