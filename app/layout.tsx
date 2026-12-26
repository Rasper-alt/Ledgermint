import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";
import { BrandLogo, NavAuth } from "@/components/LedgerMintApp";
import { AiSupportWidget } from "@/components/AiSupportWidget";

export const metadata: Metadata = {
  title: "LedgerMint — Free Online Invoice, Quote & Tax Estimator",
  description:
    "Create, customize, and download professional PDF invoices, project quotes, and 1099/VAT/GST tax estimates in 15 seconds.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col ledger-grid-bg text-slate-100 antialiased">
        <nav className="bg-slate-950/75 backdrop-blur-xl border-b border-emerald-500/20 sticky top-0 z-40 text-slate-100">
          <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
            <Link href="/">
              <BrandLogo />
            </Link>
            <div className="flex items-center gap-4 text-sm font-semibold text-slate-200">
              <Link
                href="/tools/us-1099-invoice-generator"
                className="hidden md:inline hover:text-emerald-400 transition"
              >
                Templates
              </Link>
              <Link href="/pricing" className="hover:text-emerald-400 transition">
                Pricing
              </Link>
              <NavAuth />
              <Link
                href="/pricing"
                className="bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-extrabold px-3.5 py-2 rounded-xl transition"
              >
                Go Pro
              </Link>
            </div>
          </div>
        </nav>

        <div className="flex-1">{children}</div>

        <footer className="bg-white border-t border-slate-200 mt-20 text-slate-600">
          <div className="max-w-6xl mx-auto px-4 py-10 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs">
            <div className="flex items-center gap-3">
              <BrandLogo darkText className="scale-90 origin-left" />
            </div>
            <div className="flex flex-wrap gap-5 font-medium">
              <Link href="/pricing" className="hover:text-slate-900">Pricing</Link>
              <Link href="/terms" className="hover:text-slate-900">Terms</Link>
              <Link href="/privacy" className="hover:text-slate-900">Privacy</Link>
              <Link href="/refund" className="hover:text-slate-900">Refunds</Link>
              <a href="mailto:sunarprashant543@gmail.com" className="hover:text-slate-900">Support</a>
            </div>
          </div>
        </footer>

        <AiSupportWidget />
      </body>
    </html>
  );
}
