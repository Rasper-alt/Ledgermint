"use client";
import React, { useState } from "react";

export default function PricingPage() {
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [loading, setLoading] = useState(false);

  const handleCheckout = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, name, withTrial: true }),
      });
      const data = await res.json();
      if (data.checkout_url) window.location.href = data.checkout_url;
      else alert(data.error || "Checkout error.");
    } catch {
      alert("Network error.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="max-w-5xl mx-auto px-4 py-12">
      <div className="text-center mb-10">
        <h1 className="text-4xl font-extrabold">Simple, Transparent Pricing</h1>
        <p className="text-slate-600 mt-2">Start free forever, or try Freelancer Pro free for 14 days.</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
        <div className="bg-white border rounded-2xl p-8 flex flex-col justify-between">
          <div>
            <h2 className="text-xl font-bold">Free Starter</h2>
            <div className="text-4xl font-extrabold mt-3">$0<span className="text-sm font-normal text-slate-500">/mo</span></div>
            <ul className="mt-6 space-y-2.5 text-sm text-slate-700">
              <li>✓ Unlimited PDF invoices &amp; quotes</li>
              <li>✓ USD, GBP, EUR, CAD &amp; AUD</li>
              <li>✓ 1099 &amp; UK tax estimator</li>
            </ul>
          </div>
          <a href="/" className="mt-8 block text-center border font-bold py-3 rounded-xl">Use Free Tool</a>
        </div>
        <div className="bg-white border-2 border-emerald-600 rounded-2xl p-8 shadow-md">
          <span className="bg-emerald-100 text-emerald-800 text-xs font-extrabold px-2.5 py-1 rounded-full">14-DAY FREE TRIAL</span>
          <h2 className="text-xl font-bold mt-3">Freelancer Pro</h2>
          <div className="text-4xl font-extrabold mt-2">$12<span className="text-sm font-normal text-slate-500">/mo after trial</span></div>
          <ul className="mt-5 space-y-2 text-sm text-slate-700">
            <li>✓ Zero PDF watermarks</li>
            <li>✓ Custom logo &amp; brand colors</li>
            <li>✓ 100% Ad-free workspace</li>
            <li>✓ Saved repeat clients</li>
          </ul>
          <form onSubmit={handleCheckout} className="mt-5 space-y-2.5">
            <input required placeholder="Your Name" value={name} onChange={(e) => setName(e.target.value)} className="w-full border rounded-xl px-3 py-2 text-sm" />
            <input type="email" required placeholder="Your Email" value={email} onChange={(e) => setEmail(e.target.value)} className="w-full border rounded-xl px-3 py-2 text-sm" />
            <button type="submit" disabled={loading} className="w-full bg-emerald-600 text-white font-extrabold py-3 rounded-xl">
              {loading ? "Redirecting..." : "Start 14-Day Free Trial →"}
            </button>
          </form>
        </div>
      </div>
    </main>
  );
}
