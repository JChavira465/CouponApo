"use client";

import Link from "next/link";

const steps = [
  {
    emoji: "🏬",
    title: "Pick your store",
    body: "Choose where you're shopping so pricing and deals match reality.",
  },
  {
    emoji: "📝",
    title: "Enter your list",
    body: "Type the groceries you need — no exact brand names required.",
  },
  {
    emoji: "💰",
    title: "Get your savings plan",
    body: "See the cheapest option for every item, with the reason behind each pick.",
  },
];

export default function LandingPage() {
  return (
    <div className="space-y-16">
      <section className="text-center">
        <h1 className="text-4xl font-extrabold tracking-tight text-gray-900 sm:text-5xl">
          Never overpay for groceries again
        </h1>
        <p className="mx-auto mt-4 max-w-xl text-lg text-gray-600">
          Coupon Cart compares prices, coupons, deals, and unit pricing to find the
          cheapest way to buy exactly what&apos;s on your list — and explains why.
        </p>
        <Link
          href="/store"
          className="mt-8 inline-block rounded-lg bg-brand-600 px-8 py-3 text-base font-semibold text-white shadow-sm transition hover:bg-brand-700"
        >
          Start Saving
        </Link>
      </section>

      <section className="grid gap-6 sm:grid-cols-3">
        {steps.map((step, i) => (
          <div
            key={step.title}
            className="rounded-xl border border-gray-200 bg-white p-6 text-center shadow-sm"
          >
            <div className="text-3xl">{step.emoji}</div>
            <div className="mt-2 text-xs font-semibold uppercase tracking-wide text-brand-600">
              Step {i + 1}
            </div>
            <h3 className="mt-1 text-lg font-semibold text-gray-900">{step.title}</h3>
            <p className="mt-2 text-sm text-gray-600">{step.body}</p>
          </div>
        ))}
      </section>
    </div>
  );
}
