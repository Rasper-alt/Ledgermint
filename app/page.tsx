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
      
      <section className="my-12 bg-white/95 backdrop-blur border border-slate-200 rounded-2xl p-6 sm:p-10 shadow-md space-y-6 text-slate-800">
        <div className="border-b border-slate-200 pb-4">
          <span className="text-xs font-extrabold uppercase tracking-wider text-emerald-700">Freelancer &amp; Contractor Guide</span>
          <h2 className="text-2xl font-extrabold text-slate-900 mt-1">Invoicing, Project Quotes &amp; Tax Compliance FAQ</h2>
          <p className="text-sm text-slate-600 mt-1">Essential billing practices for independent contractors and agencies in the US, UK, Canada, and Australia.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm leading-relaxed">
          <div className="space-y-2">
            <h3 className="font-bold text-slate-900 text-base">What must be included on a valid freelance invoice?</h3>
            <p className="text-slate-600">
              Every professional invoice should include your business name and contact details, your client&apos;s legal name, a unique sequential invoice number (such as INV-2026-001), issue and payment due dates, itemized service descriptions with quantities and rates, applicable tax percentages (VAT, GST, or sales tax), and the final total due.
            </p>
          </div>

          <div className="space-y-2">
            <h3 className="font-bold text-slate-900 text-base">How much should US 1099 contractors set aside for taxes?</h3>
            <p className="text-slate-600">
              Self-employed freelancers in the United States pay a 15.3% self-employment tax (Social Security and Medicare) on 92.35% of net earnings plus federal and state income tax. Most 1099 contractors set aside 25% to 30% of each paid invoice for quarterly IRS estimated payments.
            </p>
          </div>

          <div className="space-y-2">
            <h3 className="font-bold text-slate-900 text-base">When do UK, Canadian, or Australian freelancers charge VAT or GST?</h3>
            <p className="text-slate-600">
              In the UK, VAT registration is mandatory once taxable turnover exceeds £90,000 (standard rate 20%). In Canada, GST/HST registration is required above CA$30,000 over four consecutive quarters, while Australian freelancers must register for GST once annual turnover reaches A$75,000 (10% GST).
            </p>
          </div>

          <div className="space-y-2">
            <h3 className="font-bold text-slate-900 text-base">How can freelancers avoid high international wire fees?</h3>
            <p className="text-slate-600">
              Traditional banks often mark up currency exchange rates by 3% to 5% on cross-border invoices. Using multi-currency business accounts lets you share local USD, GBP, EUR, CAD, or AUD bank details directly on your invoice so overseas clients pay via local transfer with minimal conversion fees.
            </p>
          </div>
        </div>
      </section>

    </main>
  );
}

