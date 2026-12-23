import Link from "next/link";
import { LedgerMintWorkspace, ReviewSection } from "@/components/LedgerMintApp";
import { SEO_PAGES } from "@/lib/core";

export default function HomePage() {
  return (
    <main className="max-w-6xl mx-auto px-4 py-10">
      <header className="text-center max-w-3xl mx-auto mb-8">
        <span className="inline-block bg-emerald-50 text-emerald-800 border border-emerald-200 text-xs font-extrabold px-3.5 py-1 rounded-full mb-3">
          Free Forever • No Signup Required
        </span>
        <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-slate-900">
          Invoices, Quotes &amp; Tax Estimates in <span className="text-emerald-600">15 Seconds</span>
        </h1>
        <p className="text-slate-600 mt-3 text-base sm:text-lg">
          Built for independent contractors, developers, and agencies billing in USD, GBP, EUR, CAD &amp; AUD.
        </p>
      </header>
      <LedgerMintWorkspace defaultCurrency="$" defaultTaxRate={0} />
      <section className="mt-14 bg-white border border-slate-200 rounded-2xl p-6 md:p-8 shadow-sm">
        <h2 className="text-xl font-extrabold text-slate-900">Country &amp; Industry Templates</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 mt-5">
          {Object.entries(SEO_PAGES).map(([slug, cfg]) => (
            <Link key={slug} href={`/tools/${slug}`} className="border border-slate-200 hover:border-emerald-500 rounded-xl p-4 transition">
              <div className="text-[11px] font-bold text-emerald-700">{cfg.countryBadge}</div>
              <div className="font-bold text-slate-900 text-sm mt-1">{cfg.h1.replace("Free ", "")} →</div>
            </Link>
          ))}
        </div>
      </section>
      <ReviewSection />
    </main>
  );
}

