export const metadata = {
  title: "Terms of Service — LedgerMint",
  description: "Terms of Service governing the use of LedgerMint invoice tools and Pro subscriptions.",
};

export default function TermsPage() {
  return (
    <main className="max-w-4xl mx-auto px-4 py-12">
      <div className="bg-white/95 backdrop-blur border border-slate-200 rounded-2xl p-6 sm:p-10 shadow-xl text-slate-800 space-y-6 text-sm leading-relaxed">
        <div className="border-b border-slate-200 pb-4">
          <span className="text-xs font-extrabold uppercase tracking-wider text-emerald-700">Legal Policy</span>
          <h1 className="text-3xl font-extrabold text-slate-900 mt-1">Terms of Service</h1>
          <p className="text-xs text-slate-500 mt-1">Effective Date: December 26, 2026 • LedgerMint (ledgermint-m1ft.vercel.app)</p>
        </div>

        <section className="space-y-2">
          <h2 className="text-lg font-bold text-slate-900">1. Acceptance &amp; Lawful Use</h2>
          <p>
            By accessing or using <strong>LedgerMint</strong> (<strong>https://vercel.app</strong>), you agree to these Terms of Service. You agree to use LedgerMint solely for legitimate freelance, contractor, or business billing purposes and not to generate fraudulent, deceptive, or unlawful documents.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-bold text-slate-900">2. Free Tier, Pro Subscriptions &amp; Merchant of Record</h2>
          <ul className="list-disc pl-5 space-y-1 text-slate-700">
            <li><strong>Free Tier:</strong> You may generate and export standard PDF invoices and quotes free of charge without creating an account.</li>
            <li><strong>Pro Subscription:</strong> LedgerMint Pro unlocks saved client profiles, custom brand logos, watermark-free exports, and an ad-free workspace on a recurring subscription basis.</li>
            <li><strong>Billing &amp; Global Sales Tax:</strong> All paid transactions are processed by <strong>Dodo Payments</strong> acting as our official Merchant of Record. Dodo Payments handles payment processing, invoicing, and applicable indirect taxes (including US sales tax, UK/EU VAT, Canadian GST/HST, and Australian GST).</li>
            <li><strong>Cancellation:</strong> You may cancel your Pro subscription at any time. Cancellation stops future renewals while preserving Pro access through the end of your current billing period.</li>
          </ul>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-bold text-slate-900">3. Tax &amp; Accounting Disclaimer</h2>
          <p>
            LedgerMint provides invoice templates and tax estimation tools (for US 1099, UK VAT, Canada GST, and Australia ABN workflows) strictly for convenience and informational purposes. <strong>LedgerMint is not a certified public accounting firm, tax advisor, or law firm.</strong> You remain solely responsible for verifying tax rates and regulatory compliance in your jurisdiction.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-bold text-slate-900">4. Intellectual Property &amp; User Content</h2>
          <p>
            You retain 100% ownership of the business details, client records, and invoice data you enter into LedgerMint. All software code, user interface designs, and branding elements remain the intellectual property of LedgerMint.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-bold text-slate-900">5. Governing Law &amp; Contact</h2>
          <p>
            These Terms are governed by and construed in accordance with the laws of <strong>Nepal</strong>, without regard to conflict of law principles. For support or legal inquiries, contact{" "}
            <a href="mailto:sunarprashant543@gmail.com" className="font-semibold text-emerald-700 underline">
              sunarprashant543@gmail.com
            </a>.
          </p>
        </section>
      </div>
    </main>
  );
}

