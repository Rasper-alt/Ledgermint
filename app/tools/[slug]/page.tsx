import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Link from "next/link";
import { SEO_PAGES } from "@/lib/core";
import { LedgerMintWorkspace, ReviewSection } from "@/components/LedgerMintApp";

export async function generateStaticParams() {
  return Object.keys(SEO_PAGES).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const page = SEO_PAGES[slug];
  return page ? { title: page.title, description: page.metaDescription } : {};
}

export default async function NicheToolPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const page = SEO_PAGES[slug];
  if (!page) notFound();
  return (
    <main className="max-w-6xl mx-auto px-4 py-10">
      <header className="text-center mb-8">
        <span className="inline-block bg-emerald-50 text-emerald-800 border border-emerald-200 text-xs font-extrabold px-3.5 py-1 rounded-full mb-3">{page.countryBadge}</span>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900">{page.h1}</h1>
        <p className="text-slate-600 mt-3 max-w-2xl mx-auto">{page.subtitle}</p>
      </header>
      <LedgerMintWorkspace defaultCurrency={page.defaultCurrency} defaultTaxRate={page.defaultTaxRate} />
      <article className="bg-white border border-slate-200 rounded-2xl p-6 md:p-10 mt-10 shadow-sm space-y-6">
        <h2 className="text-2xl font-extrabold">{page.guideHeading}</h2>
        <p className="text-slate-600">{page.introParagraph}</p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {page.checklist.map((item, idx) => (
            <div key={idx} className="border bg-slate-50 rounded-xl p-4">
              <h3 className="font-bold text-sm">✓ {item.label}</h3>
              <p className="text-xs text-slate-600 mt-1">{item.detail}</p>
            </div>
          ))}
        </div>
        <div className="flex flex-wrap gap-2 pt-4 border-t">
          {Object.entries(SEO_PAGES).filter(([k]) => k !== slug).map(([k, cfg]) => (
            <Link key={k} href={`/tools/${k}`} className="text-xs bg-slate-100 px-3 py-1.5 rounded-lg">{cfg.h1.replace("Free ", "")} →</Link>
          ))}
        </div>
      </article>
      <ReviewSection />
    </main>
  );
}
