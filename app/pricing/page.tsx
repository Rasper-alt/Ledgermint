"use client";

import React, { useState } from "react";
import Link from "next/link";

export default function PricingPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleCheckout = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Checkout failed");
      if (data.checkout_url || data.url) {
        window.location.href = data.checkout_url || data.url;
      }
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Unable to start trial.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#022c22] text-white">
      <header className="max-w-5xl mx-auto px-6 py-6 flex items-center justify-between">
        <Link href="/" className="text-xl font-extrabold tracking-tight text-white">
          Ledger<span className="text-emerald-400">Mint</span>
        </Link>
        <Link href="/" className="text-sm font-semibold text-emerald-200 hover:text-white">
          Templates
        </Link>
      </header>

      <main className="max-w-4xl mx-auto px-6 py-12">
        <div className="text-center mb-12">
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white">
            Simple, Transparent Pricing
          </h1>
          <p className="text-emerald-200 mt-3 text-base sm:text-lg">
            Start free or try Freelancer Pro free for 14 days.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">
          {/* Free Starter Card */}
          <div className="bg-white text-slate-900 rounded-2xl p-8 shadow-xl border border-slate-200 flex flex-col justify-between">
            <div>
              <h2 className="text-xl font-bold text-slate-900">Free Starter</h2>
              <div className="mt-4 flex items-baseline gap-1">
                <span className="text-5xl font-extrabold text-slate-900">$0</span>
                <span className="text-slate-500 font-medium">/mo</span>
              </div>

              <ul className="mt-6 space-y-3 text-sm text-slate-700 font-medium">
                <li className="flex items-center gap-2">
                  <span className="text-emerald-600 font-bold">✓</span> Unlimited PDF invoices &amp; quotes
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-emerald-600 font-bold">✓</span> USD, GBP, EUR, CAD &amp; AUD
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-emerald-600 font-bold">✓</span> 1099 &amp; UK tax estimator
                </li>
              </ul>
            </div>

            <Link
              href="/"
              className="mt-8 block w-full text-center py-3 px-4 rounded-xl border-2 border-slate-300 text-slate-900 font-bold hover:bg-slate-100 transition"
            >
              Use Free Now
            </Link>
          </div>

          {/* Freelancer Pro Card */}
          <div className="bg-white text-slate-900 rounded-2xl p-8 shadow-xl border-2 border-emerald-500 flex flex-col justify-between">
            <div>
              <span className="inline-block bg-emerald-100 text-emerald-800 text-xs font-extrabold uppercase tracking-wider px-3 py-1 rounded-full">
                14-Day Free Trial
              </span>
              <h2 className="text-xl font-bold text-slate-900 mt-3">Freelancer Pro</h2>
              <div className="mt-3 flex items-baseline gap-1">
                <span className="text-5xl font-extrabold text-slate-900">$12</span>
                <span className="text-slate-500 font-medium">/mo after trial</span>
              </div>

              <ul className="mt-6 space-y-3 text-sm text-slate-700 font-medium">
                <li className="flex items-center gap-2">
                  <span className="text-emerald-600 font-bold">✓</span> Zero PDF watermarks
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-emerald-600 font-bold">✓</span> Custom logo &amp; brand colors
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-emerald-600 font-bold">✓</span> 100% Ad-free workspace
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-emerald-600 font-bold">✓</span> Saved repeat clients
                </li>
              </ul>

              <form onSubmit={handleCheckout} className="mt-6 space-y-3">
                <input
                  type="text"
                  required
                  placeholder="Your Name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-300 bg-slate-50 text-slate-900 placeholder-slate-400 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
                <input
                  type="email"
                  required
                  placeholder="Your Email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-300 bg-slate-50 text-slate-900 placeholder-slate-400 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
                {error && <p className="text-xs text-red-600 font-semibold">{error}</p>}
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-3 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm shadow-md transition disabled:opacity-60"
                >
                  {loading ? "Starting Trial..." : "Start 14-Day Free Trial →"}
                </button>
              </form>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

