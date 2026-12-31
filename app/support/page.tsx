import React from "react";
import Link from "next/link";

export default function SupportPage() {
  return (
    <div className="min-h-screen bg-[#022c22] text-white">
      <header className="max-w-4xl mx-auto px-6 py-6 flex items-center justify-between">
        <Link href="/" className="text-xl font-extrabold tracking-tight text-white">
          Ledger<span className="text-emerald-400">Mint</span>
        </Link>
        <Link href="/pricing" className="text-sm font-semibold text-emerald-200 hover:text-white">
          Pricing
        </Link>
      </header>

      <main className="max-w-3xl mx-auto px-6 py-12">
        <div className="bg-white text-slate-900 rounded-2xl p-8 sm:p-10 shadow-xl border border-slate-200 space-y-6">
          <div>
            <span className="text-xs font-extrabold uppercase tracking-wider text-emerald-700">
              Customer Support
            </span>
            <h1 className="text-3xl font-extrabold text-slate-900 mt-1">
              How Can We Help?
            </h1>
            <p className="text-slate-600 mt-2 text-sm sm:text-base">
              Need help with PDF exports, currency formatting, or your Freelancer Pro subscription? Reach our team directly below.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="p-5 rounded-xl bg-slate-50 border border-slate-200">
              <h2 className="font-bold text-slate-900 text-base">Direct Email Support</h2>
              <p className="text-sm text-slate-600 mt-1">
                Typical response time: within 24 hours (Mon–Sat).
              </p>
              <a
                href="mailto:sunarprashant543@gmail.com"
                className="inline-block mt-3 text-sm font-bold text-emerald-700 hover:underline"
              >
                sunarprashant543@gmail.com →
              </a>
            </div>

            <div className="p-5 rounded-xl bg-slate-50 border border-slate-200">
              <h2 className="font-bold text-slate-900 text-base">Billing &amp; 14-Day Trial</h2>
              <p className="text-sm text-slate-600 mt-1">
                Cancel anytime before day 14 with zero charge, or request a refund under our{" "}
                <Link href="/refund" className="text-emerald-700 font-semibold underline">
                  Refund Policy
                </Link>.
              </p>
            </div>
          </div>

          <div className="border-t border-slate-200 pt-5 text-sm text-slate-600 flex flex-wrap gap-4">
            <Link href="/" className="font-semibold text-slate-900 hover:underline">← Back to Invoice Generator</Link>
            <Link href="/terms" className="hover:underline">Terms of Service</Link>
            <Link href="/privacy" className="hover:underline">Privacy Policy</Link>
          </div>
        </div>
      </main>
    </div>
  );
}
