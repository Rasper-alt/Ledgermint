export const metadata = {
  title: "Privacy Policy — LedgerMint",
  description: "How LedgerMint collects, uses, and protects your data across the US, UK, Canada, Australia, and worldwide.",
};

export default function PrivacyPage() {
  return (
    <main className="max-w-4xl mx-auto px-4 py-12">
      <div className="bg-white/95 backdrop-blur border border-slate-200 rounded-2xl p-6 sm:p-10 shadow-xl text-slate-800 space-y-6 text-sm leading-relaxed">
        <div className="border-b border-slate-200 pb-4">
          <span className="text-xs font-extrabold uppercase tracking-wider text-emerald-700">Legal Policy</span>
          <h1 className="text-3xl font-extrabold text-slate-900 mt-1">Privacy Policy</h1>
          <p className="text-xs text-slate-500 mt-1">Effective Date: December 26, 2026 • LedgerMint (ledgermint-m1ft.vercel.app)</p>
        </div>

        <section className="space-y-2">
          <h2 className="text-lg font-bold text-slate-900">1. Information We Collect</h2>
          <p>
            LedgerMint (&ldquo;we,&rdquo; &ldquo;our,&rdquo; or &ldquo;us&rdquo;) operates <strong>https://vercel.app</strong> (the &ldquo;Service&rdquo;). We collect only the information necessary to provide our invoice generator and Pro subscription features:
          </p>
          <ul className="list-disc pl-5 space-y-1 text-slate-700">
            <li><strong>Invoice &amp; Quote Data:</strong> Free-tier invoice details (client names, line items, and totals) are processed directly in your browser to generate PDFs. Pro subscribers may optionally save client records securely in our cloud database.</li>
            <li><strong>Account Information:</strong> When you sign in via magic link, we collect your email address and subscription status.</li>
            <li><strong>Payment &amp; Tax Information:</strong> All Pro subscription payments are processed by our Merchant of Record, <strong>Dodo Payments</strong>. We never store your credit card, debit card, or bank account credentials on our servers.</li>
            <li><strong>Technical &amp; Analytics Data:</strong> Standard browser type, device type, country, and page performance metrics used to maintain security and improve the Service.</li>
          </ul>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-bold text-slate-900">2. Cookies, Google AdSense &amp; Partner Affiliate Links</h2>
          <ul className="list-disc pl-5 space-y-1 text-slate-700">
            <li><strong>Essential Storage:</strong> We use essential cookies and local storage to maintain your login session and workspace preferences.</li>
            <li><strong>Third-Party Advertising (Google AdSense):</strong> Free pages may display advertisements served by Google AdSense and its advertising partners. These partners may use cookies or web beacons to serve ads based on your prior visits to this or other websites. You may opt out of personalized advertising anytime through Google Ads Settings.</li>
            <li><strong>B2B Affiliate Links:</strong> LedgerMint participates in partner affiliate programs (such as Wise Business and business accounting software partners). If you click a partner link and open an account, we may earn a referral commission at zero additional cost to you.</li>
          </ul>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-bold text-slate-900">3. How We Use &amp; Share Data</h2>
          <p>
            We never sell your personal data. We share limited data strictly with trusted infrastructure providers required to operate LedgerMint, including cloud hosting (Vercel), database/authentication services (Supabase), AI support processing (Google Gemini API for support chat queries), and billing/tax compliance (Dodo Payments).
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-bold text-slate-900">4. International Privacy Rights (US, UK, EU, Canada &amp; Australia)</h2>
          <p>
            Whether you access LedgerMint from the United States (CCPA/CPRA), United Kingdom (UK GDPR), European Union (GDPR), Canada (PIPEDA), or Australia (Australian Privacy Principles), you have the right to request access to, correction of, or deletion of your personal account data. To submit a privacy request, contact us at{" "}
            <a href="mailto:sunarprashant543@gmail.com" className="font-semibold text-emerald-700 underline">
              sunarprashant543@gmail.com
            </a>.
          </p>
        </section>
      </div>
    </main>
  );
}
