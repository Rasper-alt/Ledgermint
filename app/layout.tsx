import type { Metadata } from "next";
import Link from "next/link";
import { BrandLogo, NavAuth } from "@/components/LedgerMintApp";
import "./globals.css";
import { AiSupportWidget } from "@/components/AiSupportWidget";
export const metadata: Metadata = {
  title: "LedgerMint — Free Freelance Invoice, Quote & 1099/VAT Tax Hub",
  description: "Create clean USD, GBP, EUR, CAD, and AUD PDF invoices and project quotes in seconds.",
  other: { "google-adsense-account": "ca-pub-0000000000000000" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script async src="https://googlesyndication.com" crossOrigin="anonymous" />
      </head>
       <body className="min-h-screen flex flex-col ledger-grid-bg text-slate-100 antialiased">
         <nav className="bg-slate-950/75 backdrop-blur-xl border-b border-emerald-500/20 sticky top-0 z-40 text-slate-100">
          <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between gap-4">
            <Link href="/"><BrandLogo /></Link>
            <div className="flex items-center gap-4 text-sm font-semibold text-slate-200">
              <Link href="/tools/us-1099-invoice-generator" className="hidden md:inline hover:text-emerald-700">Templates</Link>
              <Link href="/pricing" className="hover:text-emerald-700">Pricing</Link>
              <NavAuth />
              <Link href="/pricing" className="bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-extrabold px-4 py-2 rounded-xl">Go Pro</Link>
            </div>
          </div>
        </nav>
        <div className="flex-1">{children}</div>
        <footer className="bg-white border-t border-slate-200 mt-20">
          <div className="max-w-6xl mx-auto px-4 py-10 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-slate-500">
            <div className="flex items-center gap-3"><BrandLogo className="scale-90 origin-left" /><span>© {new Date().getFullYear()} LedgerMint.</span></div>
            <div className="flex flex-wrap gap-5 font-medium">
              <Link href="/pricing">Pricing</Link>
              <Link href="/terms">Terms</Link>
              <Link href="/privacy">Privacy</Link>
              <Link href="/refund">Refunds</Link>
              <a href="mailto:sunarprashant543@gmail.com">Support</a>
            </div>
          </div>
        </footer>
           <AiSupportWidget />
      </body>
    </html>
  );
}
