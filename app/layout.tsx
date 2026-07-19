import type { Metadata } from "next";
import "./globals.css";
import { CartProvider } from "@/context/CartContext";
import Header from "@/components/Header";

export const metadata: Metadata = {
  title: "Coupon Cart — Smarter Grocery Savings",
  description:
    "Pick a store, enter your grocery list, and get the cheapest purchase strategy with explainable recommendations.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <CartProvider>
          <Header />
          <main className="mx-auto min-h-[calc(100vh-65px)] max-w-3xl px-4 py-8">
            {children}
          </main>
        </CartProvider>
      </body>
    </html>
  );
}
