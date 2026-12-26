import Link from "next/link";
import { LedgerMintWorkspace, ReviewSection } from "@/components/LedgerMintApp";
import { SEO_PAGES } from "@/lib/core";

export default function HomePage() {
  return (
    <main className="max-w-6xl mx-auto px-4 py-10">
      <header className="text-center max-w-3xl mx-auto mb-10">
        <span className="inline-block bg-emerald-500/15 text-emerald-300 border border-emerald-400/30 backdrop-blur-sm text-xs font-extrabold px-4 py-1.5 rounded-full mb-4 shadow-sm">
          ✨ Free Forever • No Signup Required
        </span>
        <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-white drop-shadow-sm">
          Invoices, Quotes &amp; Tax Estimates in{" "}
          <span className="bg-gradient-to-r from-emerald-400 via-teal-300 to-cyan-300 bg-clip-text text-transparent">
            15 Seconds
          </span>
        </h1>
        <p className="text-slate-300 mt-4 text-base sm:text-lg leading-relaxed">
          Built for independent contractors, developers, and agencies billing in USD, GBP, EUR, CAD &amp; AUD.
        </p>
      </header>

      <div className="text-slate-900">
        <LedgerMintWorkspace defaultCurrency="$" defaultTaxRate={0} />
      </div>

      <section className="mt-14 bg-white/95 backdrop-blur border border-slate-200/90 rounded-2xl p-6 md:p-8 shadow-xl text-slate-900">
        <h2 className="text-xl font-extrabold text-slate-900">Country &amp; Industry Templates</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 mt-5">
          {Object.entries(SEO_PAGES).map(([slug, cfg]) => (
            <Link
              key={slug}
              href={`/tools/${slug}`}
              className="border border-slate-200 hover:border-emerald-500 hover:bg-emerald-50/40 rounded-xl p-4 transition"
            >
              <div className="text-[11px] font-bold text-emerald-700">{cfg.countryBadge}</div>
              <div className="font-bold text-slate-900 text-sm mt-1">
                {cfg.h1.replace("Free ", "")} →
              </div>
            </Link>
          ))}
        </div>
      </section>

      <div className="text-slate-900">
        <ReviewSection />
      </div>
    </main>
  );
}

