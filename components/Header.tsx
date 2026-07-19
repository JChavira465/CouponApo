"use client";

import Link from "next/link";

export default function Header() {
  return (
    <header className="border-b border-gray-200 bg-white">
      <div className="mx-auto flex max-w-3xl items-center justify-between px-4 py-4">
        <Link href="/" className="flex items-center gap-2">
          <span className="text-xl">🛒</span>
          <span className="text-lg font-bold text-gray-900">Coupon Cart</span>
        </Link>
        <nav className="text-sm text-gray-500">
          <span>Smart grocery savings</span>
        </nav>
      </div>
    </header>
  );
}
