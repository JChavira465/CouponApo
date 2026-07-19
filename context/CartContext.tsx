"use client";

import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  ReactNode,
} from "react";
import { ShoppingListItem } from "@/lib/types";

interface CartState {
  storeId: string | null;
  items: ShoppingListItem[];
}

interface CartContextValue extends CartState {
  setStoreId: (storeId: string) => void;
  setItems: (items: ShoppingListItem[]) => void;
  reset: () => void;
  hydrated: boolean;
}

const STORAGE_KEY = "couponcart_state";

const CartContext = createContext<CartContextValue | undefined>(undefined);

export function CartProvider({ children }: { children: ReactNode }) {
  const [storeId, setStoreIdState] = useState<string | null>(null);
  const [items, setItemsState] = useState<ShoppingListItem[]>([]);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed: CartState = JSON.parse(raw);
        setStoreIdState(parsed.storeId ?? null);
        setItemsState(parsed.items ?? []);
      }
    } catch {
      // ignore corrupted local storage
    } finally {
      setHydrated(true);
    }
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify({ storeId, items }));
  }, [storeId, items, hydrated]);

  const value = useMemo<CartContextValue>(
    () => ({
      storeId,
      items,
      hydrated,
      setStoreId: (id: string) => setStoreIdState(id),
      setItems: (next: ShoppingListItem[]) => setItemsState(next),
      reset: () => {
        setStoreIdState(null);
        setItemsState([]);
      },
    }),
    [storeId, items, hydrated]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within a CartProvider");
  return ctx;
}
