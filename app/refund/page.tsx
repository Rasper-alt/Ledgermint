export const metadata = {
  title: "Refund & Cancellation Policy — LedgerMint",
  description: "Clear cancellation and 7-day satisfaction refund policy for LedgerMint Pro subscribers.",
};

export default function RefundPage() {
  return (
    <main className="max-w-4xl mx-auto px-4 py-12">
      <div className="bg-white/95 backdrop-blur border border-slate-200 rounded-2xl p-6 sm:p-10 shadow-xl text-slate-800 space-y-6 text-sm leading-relaxed">
        <div className="border-b border-slate-200 pb-4">
          <span className="text-xs font-extrabold uppercase tracking-wider text-emerald-700">Legal Policy</span>
          <h1 className="text-3xl font-extrabold text-slate-900 mt-1">Refund &amp; Cancellation Policy</h1>
          <p className="text-xs text-slate-500 mt-1">Effective Date: December 26, 2026 • LedgerMint (ledgermint-m1ft.vercel.app)</p>
        </div>

        <section className="space-y-2">
          <h2 className="text-lg font-bold text-slate-900">1. Free Trial &amp; Subscription Cancellation</h2>
          <ul className="list-disc pl-5 space-y-1 text-slate-700">
            <li><strong>14-Day Free Trial:</strong> If your Pro plan begins with a 14-day free trial, you will not be billed during the trial window. Cancel anytime before the trial ends to avoid any charge.</li>
            <li><strong>Canceling an Active Subscription:</strong> You may cancel your Pro subscription at any time. Canceling stops future automatic renewals, and your Pro features remain active until the end of your current paid billing cycle.</li>
          </ul>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-bold text-slate-900">2. 7-Day Satisfaction Refund Guarantee</h2>
          <p>
            If you are unsatisfied with LedgerMint Pro or were billed unintentionally, you may request a <strong>full refund within 7 days</strong> of your initial subscription payment. Duplicate charges or verified technical billing errors are refunded in full regardless of timeframe.
          </p>
          <p>
            Subsequent monthly or annual renewal charges are generally non-refundable once the new billing period has commenced, except where mandatory consumer refund rights apply under local laws (including UK, EU, Canadian, or Australian consumer protection statutes).
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-bold text-slate-900">3. How to Request a Refund</h2>
          <p>
            To request a refund, email{" "}
            <a href="mailto:sunarprashant543@gmail.com" className="font-semibold text-emerald-700 underline">
              sunarprashant543@gmail.com
            </a>{" "}
            with the email address used for your LedgerMint account and your <strong>Dodo Payments</strong> order receipt ID. Approved refunds are issued via Dodo Payments back to your original payment method within <strong>5–10 business days</strong>.
          </p>
        </section>
      </div>
    </main>
  );
}

