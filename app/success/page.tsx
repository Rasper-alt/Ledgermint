import Link from "next/link";
export default function SuccessPage() {
  return (
    <main className="max-w-xl mx-auto px-4 py-20 text-center">
      <div className="bg-white border rounded-2xl p-8 shadow-sm">
        <div className="text-4xl mb-3">🎉</div>
        <h1 className="text-2xl font-extrabold">Welcome to LedgerMint Pro!</h1>
        <p className="text-sm text-slate-600 mt-2">Click Member Login in the top bar with your checkout email anytime to unlock Pro features.</p>
        <Link href="/" className="mt-6 inline-block bg-emerald-600 text-white font-extrabold px-6 py-3 rounded-xl">Go to Workspace →</Link>
      </div>
    </main>
  );
}
