"use client";
import React, { useState, useEffect } from "react";
import { jsPDF } from "jspdf";
import { createClient } from "@/lib/core";
import {
  FileText, Calculator, Sparkles, Download, Lock, Plus, Trash2,
  Mail, CheckCircle2, Palette, Users, BookmarkPlus, Star,
} from "lucide-react";

export function BrandLogo({ className = "" }: { className?: string }) {
  return (
    <div className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
        <rect width="32" height="32" rx="9" fill="#059669" />
        <path d="M10 8.5C10 7.7 10.7 7 11.5 7H20.5C21.3 7 22 7.7 22 8.5V24.2L19.3 22.6L16 24.5L12.7 22.6L10 24.2V8.5Z" fill="white" />
        <path d="M13.3 15.2L15.1 17L18.9 13.2" stroke="#059669" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <span className="text-xl font-extrabold tracking-tight text-slate-900">
        Ledger<span className="text-emerald-600">Mint</span>
      </span>
    </div>
  );
}

export function NavAuth() {
  const supabase = createClient();
  const [email, setEmail] = useState("");
  const [userEmail, setUserEmail] = useState<string | null>(null);
  const [isPro, setIsPro] = useState(false);
  const [showInput, setShowInput] = useState(false);
  const [sent, setSent] = useState(false);

  useEffect(() => {
    supabase.auth.getUser().then(async ({ data: { user } }) => {
      if (user?.email) {
        setUserEmail(user.email);
        const { data } = await supabase.from("profiles").select("is_pro").eq("id", user.id).single();
        setIsPro(Boolean(data?.is_pro));
      }
    });
  }, []);

  if (userEmail) {
    return (
      <div className="flex items-center gap-2.5 text-xs">
        {isPro && <span className="bg-emerald-100 text-emerald-800 font-extrabold px-2.5 py-0.5 rounded-full">PRO</span>}
        <span className="hidden sm:inline text-slate-600">{userEmail}</span>
        <button onClick={async () => { await supabase.auth.signOut(); window.location.reload(); }} className="text-slate-400 hover:text-slate-800 underline">
          Sign out
        </button>
      </div>
    );
  }
  if (sent) return <span className="text-xs font-bold text-emerald-700">✓ Check email for login link!</span>;

  return showInput ? (
    <form
      onSubmit={async (e) => {
        e.preventDefault();
        await supabase.auth.signInWithOtp({ email: email.toLowerCase().trim(), options: { emailRedirectTo: window.location.origin } });
        setSent(true);
      }}
      className="flex items-center gap-1.5"
    >
      <input type="email" required placeholder="Your email..." value={email} onChange={(e) => setEmail(e.target.value)} className="border rounded-lg px-2.5 py-1 text-xs w-36" />
      <button type="submit" className="bg-slate-900 text-white text-xs font-bold px-2.5 py-1 rounded-lg">Send</button>
    </form>
  ) : (
    <button onClick={() => setShowInput(true)} className="text-xs font-bold text-slate-700 hover:text-emerald-700">
      Member Login
    </button>
  );
}

export function AdSlot({ isPro = false, variant = "leaderboard" }: { isPro?: boolean; variant?: "leaderboard" | "affiliate" }) {
  useEffect(() => {
    if (isPro || variant !== "leaderboard") return;
    try { ((window as any).adsbygoogle = (window as any).adsbygoogle || []).push({}); } catch {}
  }, [isPro, variant]);

  if (isPro) return null;

  if (variant === "affiliate") {
    return (
      <div className="my-6 bg-slate-900 text-white rounded-2xl p-5 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div>
          <span className="text-[10px] font-bold uppercase bg-emerald-500/20 text-emerald-300 px-2.5 py-0.5 rounded-full">Partner Offer</span>
          <h4 className="font-bold text-sm mt-1">Receive International Client Payments with Real Exchange Rates</h4>
          <p className="text-xs text-slate-300">Get USD, GBP, EUR, CAD &amp; AUD bank details with Wise Business.</p>
        </div>
        <a href="https://wise.com" target="_blank" rel="noopener noreferrer sponsored" className="shrink-0 bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-extrabold px-4 py-2.5 rounded-xl">
          Open Free Account →
        </a>
      </div>
    );
  }

  return (
    <div className="my-5 rounded-2xl border border-slate-200 bg-white p-2.5 text-center">
      <div className="text-[10px] uppercase tracking-widest text-slate-400 mb-1">Sponsored</div>
      <ins className="adsbygoogle block" style={{ display: "block" }} data-ad-client="ca-pub-0000000000000000" data-ad-slot="1234567890" data-ad-format="auto" data-full-width-responsive="true" />
    </div>
  );
}

function hexToRgb(hex: string): [number, number, number] {
  const c = hex.replace("#", "");
  if (c.length !== 6) return [5, 150, 105];
  const n = parseInt(c, 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

export function LedgerMintWorkspace({ defaultCurrency = "$", defaultTaxRate = 0 }: { defaultCurrency?: string; defaultTaxRate?: number }) {
  const supabase = createClient();
  const [userId, setUserId] = useState<string | null>(null);
  const [isPro, setIsPro] = useState(false);
  const [clients, setClients] = useState<{ id: string; name: string; email: string | null; default_currency: string }[]>([]);
  const [tab, setTab] = useState<"invoice" | "quote" | "tax">("invoice");

  const [bizName, setBizName] = useState("Northstar Studio");
  const [bizEmail, setBizEmail] = useState("billing@northstar.co");
  const [clientName, setClientName] = useState("Acme Cloud Inc.");
  const [clientEmail, setClientEmail] = useState("ap@acmecloud.io");
  const [docNum, setDocNum] = useState("INV-2026-001");
  const [dueDate, setDueDate] = useState("2026-01-15");
  const [currency, setCurrency] = useState(defaultCurrency);
  const [taxRate, setTaxRate] = useState(defaultTaxRate);
  const [brandColor, setBrandColor] = useState("#059669");
  const [logoUrl, setLogoUrl] = useState<string | null>(null);
  const [notes, setNotes] = useState("Thank you for your business! Payment due within 14 days.");
  const [items, setItems] = useState([
    { description: "UI/UX Product Design & Prototyping", qty: 1, rate: 1500 },
    { description: "Frontend Development", qty: 8, rate: 90 },
  ]);
  const [emailPreview, setEmailPreview] = useState("");
  const [income, setIncome] = useState(85000);
  const [expenses, setExpenses] = useState(12000);
  const [country, setCountry] = useState<"US" | "UK">("US");

  useEffect(() => {
    supabase.auth.getUser().then(async ({ data: { user } }) => {
      if (!user) return;
      setUserId(user.id);
      if (user.email) setBizEmail(user.email);
      const { data: prof } = await supabase.from("profiles").select("is_pro").eq("id", user.id).single();
      if (prof?.is_pro) {
        setIsPro(true);
        const { data: list } = await supabase.from("clients").select("id,name,email,default_currency");
        if (list) setClients(list);
      }
    });
  }, []);

  const subtotal = items.reduce((s, i) => s + i.qty * i.rate, 0);
  const taxAmt = (subtotal * taxRate) / 100;
  const total = subtotal + taxAmt;

  const downloadPDF = () => {
    const doc = new jsPDF();
    const [r, g, b] = hexToRgb(brandColor);
    doc.setFillColor(r, g, b);
    doc.rect(0, 0, 210, 8, "F");

    if (isPro && logoUrl) {
      try { doc.addImage(logoUrl, "PNG", 14, 15, 20, 20); } catch {}
    }

    doc.setFont("helvetica", "bold");
    doc.setFontSize(22);
    doc.text(tab === "quote" ? "PROJECT QUOTE" : "INVOICE", isPro && logoUrl ? 40 : 14, 25);

    doc.setFont("helvetica", "normal");
    doc.setFontSize(10);
    doc.text(`From: ${bizName} (${bizEmail})`, 14, 44);
    doc.text(`Bill To: ${clientName}`, 14, 51);
    doc.text(`Doc #: ${docNum}`, 148, 44);
    doc.text(`Due: ${dueDate}`, 148, 51);

    let y = 68;
    doc.setFont("helvetica", "bold");
    doc.text("Description", 14, y);
    doc.text("Qty", 122, y);
    doc.text("Rate", 145, y);
    doc.text("Amount", 172, y);

    doc.setFont("helvetica", "normal");
    items.forEach((it) => {
      y += 9;
      doc.text((it.description || "Service").slice(0, 50), 14, y);
      doc.text(String(it.qty), 122, y);
      doc.text(`${currency}${it.rate.toFixed(2)}`, 145, y);
      doc.text(`${currency}${(it.qty * it.rate).toFixed(2)}`, 172, y);
    });

    y += 15;
    doc.text(`Subtotal: ${currency}${subtotal.toFixed(2)}`, 142, y);
    y += 7;
    doc.text(`Tax (${taxRate}%): ${currency}${taxAmt.toFixed(2)}`, 142, y);
    y += 9;
    doc.setFont("helvetica", "bold");
    doc.setTextColor(r, g, b);
    doc.text(`Total: ${currency}${total.toFixed(2)}`, 142, y);

    doc.setFont("helvetica", "normal");
    doc.setTextColor(100, 116, 139);
    doc.text(notes, 14, y + 18, { maxWidth: 180 });

    if (!isPro) {
      doc.setFontSize(8.5);
      doc.text("Created free with LedgerMint — Upgrade to Pro to remove watermark", 14, 286);
    }
    doc.save(`${docNum}.pdf`);
  };

  const net = Math.max(0, income - expenses);
  const estTax = country === "US" ? net * 0.9235 * 0.153 + Math.max(0, net - 14600) * 0.18 : Math.max(0, net - 12570) * 0.26;

  return (
    <div className="space-y-6">
      <AdSlot isPro={isPro} variant="leaderboard" />

      <div className="flex flex-wrap items-center justify-between gap-2 bg-white p-2 rounded-2xl border border-slate-200 shadow-sm">
        <div className="flex flex-wrap gap-1.5">
          {[
            { id: "invoice", label: "Invoice", Icon: FileText },
            { id: "quote", label: "Quote", Icon: Sparkles },
            { id: "tax", label: "Tax Estimator", Icon: Calculator },
          ].map(({ id, label, Icon }) => (
            <button
              key={id}
              onClick={() => setTab(id as any)}
              className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-bold ${tab === id ? "bg-slate-900 text-white" : "text-slate-600 hover:bg-slate-100"}`}
            >
              <Icon className="w-4 h-4 text-emerald-400" /> {label}
            </button>
          ))}
        </div>
        {isPro ? (
          <span className="inline-flex items-center gap-1 bg-emerald-100 text-emerald-900 text-xs font-extrabold px-3 py-1 rounded-full">
            <CheckCircle2 className="w-3.5 h-3.5" /> PRO ACTIVE
          </span>
        ) : (
          <a href="/pricing" className="text-xs font-extrabold text-emerald-700 bg-emerald-50 px-3 py-1.5 rounded-xl">
            14-Day Free Trial →
          </a>
        )}
      </div>

      {tab === "tax" ? (
        <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-4">
            <div className="flex gap-2">
              <button onClick={() => setCountry("US")} className={`px-3 py-1.5 text-xs font-bold rounded-lg border ${country === "US" ? "bg-slate-900 text-white" : ""}`}>🇺🇸 US 1099</button>
              <button onClick={() => setCountry("UK")} className={`px-3 py-1.5 text-xs font-bold rounded-lg border ${country === "UK" ? "bg-slate-900 text-white" : ""}`}>🇬🇧 UK Sole Trader</button>
            </div>
            <div>
              <label className="text-xs font-bold uppercase text-slate-600">Annual Gross Income</label>
              <input type="number" value={income} onChange={(e) => setIncome(Number(e.target.value))} className="mt-1 w-full border rounded-xl p-2.5 font-bold" />
            </div>
            <div>
              <label className="text-xs font-bold uppercase text-slate-600">Business Expenses</label>
              <input type="number" value={expenses} onChange={(e) => setExpenses(Number(e.target.value))} className="mt-1 w-full border rounded-xl p-2.5 font-bold" />
            </div>
          </div>
          <div className="bg-slate-900 text-white rounded-2xl p-6 flex flex-col justify-between">
            <div>
              <div className="text-xs font-bold uppercase text-emerald-400">Estimated Annual Tax Reserve</div>
              <div className="text-4xl font-extrabold mt-2">{country === "US" ? "$" : "£"}{Math.round(estTax).toLocaleString()}</div>
              <p className="text-xs text-slate-300 mt-2">Set aside ~{income > 0 ? Math.round((estTax / income) * 100) : 0}% of each invoice.</p>
            </div>
            <button onClick={() => setTab("invoice")} className="mt-4 bg-emerald-500 text-slate-950 font-extrabold py-2.5 rounded-xl text-sm">Create Invoice →</button>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-7 bg-white border border-slate-200 rounded-2xl p-5 shadow-sm space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b">
              <div className="flex items-center gap-2">
                <Palette className="w-4 h-4 text-slate-500" />
                <input type="color" value={brandColor} disabled={!isPro} onChange={(e) => setBrandColor(e.target.value)} className="w-6 h-6 rounded" />
                {!isPro && <span className="text-[11px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded"><Lock className="w-3 h-3 inline" /> Pro</span>}
              </div>
              {isPro ? (
                <div className="flex items-center gap-2">
                  {clients.length > 0 && (
                    <select onChange={(e) => { const f = clients.find((c) => c.id === e.target.value); if (f) { setClientName(f.name); setCurrency(f.default_currency); } }} defaultValue="" className="border rounded-lg px-2 py-1 text-xs">
                      <option value="" disabled>Load Client</option>
                      {clients.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
                    </select>
    mkdir -p lib components

cat << 'EOF' > lib/core.ts
import { createBrowserClient } from "@supabase/ssr";

export function createClient() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL || "https://supabase.co";
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "placeholder-anon-key";
  return createBrowserClient(url, key);
}

export interface SeoPageConfig {
  title: string;
  metaDescription: string;
  h1: string;
  subtitle: string;
  countryBadge: string;
  defaultCurrency: string;
  defaultTaxRate: number;
  guideHeading: string;
  introParagraph: string;
  checklist: { label: string; detail: string }[];
  faq: { q: string; a: string }[];
}

export const SEO_PAGES: Record<string, SeoPageConfig> = {
  "us-1099-invoice-generator": {
    title: "Free US 1099 Contractor Invoice Generator (PDF) — LedgerMint",
    metaDescription: "Create IRS-ready 1099 independent contractor PDF invoices in USD. Free instant download.",
    h1: "Free US 1099 Contractor Invoice Generator",
    subtitle: "Generate clean, audit-ready USD invoices for US clients in seconds with Net-15/Net-30 terms.",
    countryBadge: "🇺🇸 United States • USD ($)",
    defaultCurrency: "$",
    defaultTaxRate: 0,
    guideHeading: "How to Format a 1099 Independent Contractor Invoice",
    introParagraph: "Independent contractors and single-member LLCs in the United States rely on itemized invoices for Schedule C bookkeeping and fast ACH payouts. Match your W-9 name and use sequential invoice numbers.",
    checklist: [
      { label: "Match Form W-9 Name", detail: "Use your legal name or registered LLC name so client accounts payable releases funds quickly." },
      { label: "Sequential Invoice Numbers", detail: "Use clear tracking IDs like INV-2026-001 for clean tax records." },
    ],
    faq: [
      { q: "Should I put my SSN on an invoice?", a: "No. Provide your SSN or EIN securely via IRS Form W-9 during onboarding, not on routine PDFs." },
    ],
  },
  "uk-vat-invoice-maker": {
    title: "Free UK VAT Invoice Generator (GBP £) — HMRC Ready | LedgerMint",
    metaDescription: "Create HMRC-compliant UK VAT and sole trader PDF invoices in GBP (£) with 20% VAT calculation.",
    h1: "Free UK VAT & Sole Trader Invoice Generator",
    subtitle: "Build crisp GBP (£) invoices for UK companies and sole traders with 20% VAT presets.",
    countryBadge: "🇬🇧 United Kingdom • GBP (£)",
    defaultCurrency: "£",
    defaultTaxRate: 20,
    guideHeading: "HMRC Requirements for a Valid UK VAT Invoice",
    introParagraph: "UK VAT-registered businesses must display their 9-digit GB VAT number, supply date, net subtotal, and VAT rate on every commercial invoice.",
    checklist: [
      { label: "20% Standard VAT Rate", detail: "Pre-set to 20% for standard UK services; set to 0% if operating as a non-VAT sole trader." },
      { label: "Unique Sequential Number", detail: "HMRC requires continuous, non-repeating invoice numbers." },
    ],
    faq: [
      { q: "Do sole traders need a company number?", a: "No, sole traders simply list their full name and UK business address." },
    ],
  },
  "canada-gst-hst-invoice-generator": {
    title: "Free Canadian GST/HST Invoice Generator (CAD) — LedgerMint",
    metaDescription: "Generate CRA-compliant Canadian freelancer invoices in CAD with automatic GST/HST tax calculation.",
    h1: "Free Canadian GST/HST Invoice Generator",
    subtitle: "Create professional CAD invoices for Canadian businesses with customizable GST or HST rates.",
    countryBadge: "🇨🇦 Canada • CAD (CA$)",
    defaultCurrency: "CA$",
    defaultTaxRate: 13,
    guideHeading: "CRA Invoice Rules for Canadian Contractors",
    introParagraph: "Canadian contractors registered for GST/HST should include their CRA Business Number (RT0001) and charge destination-based provincial tax rates.",
    checklist: [
      { label: "Provincial HST/GST Rate", detail: "Pre-loaded with 13% Ontario HST; adjust to 5% GST for Alberta/BC or 0% for US clients." },
    ],
    faq: [
      { q: "Do I charge GST/HST to US clients?", a: "Generally no—exports of services to non-resident US clients are zero-rated (0%)." },
    ],
  },
  "australia-abn-invoice-generator": {
    title: "Free Australian ABN Tax Invoice Generator (AUD) — LedgerMint",
    metaDescription: "Create ATO-compliant Australian ABN tax invoices in AUD with 10% GST calculation.",
    h1: "Free Australian ABN & GST Tax Invoice Generator",
    subtitle: "Generate clean AUD tax invoices for Australian sole traders and Pty Ltd businesses.",
    countryBadge: "🇦🇺 Australia • AUD (A$)",
    defaultCurrency: "A$",
    defaultTaxRate: 10,
    guideHeading: "ATO Tax Invoice Checklist",
    introParagraph: "Display your 11-digit Australian Business Number (ABN) prominently to avoid 47% no-ABN withholding, and include 10% GST if registered.",
    checklist: [
      { label: "11-Digit ABN", detail: "Include your ABN and BSB/PayID details in the notes for fast domestic settlement." },
    ],
    faq: [
      { q: "When is 10% GST required?", a: "Once your gross turnover hits $75,000 AUD per year." },
    ],
  },
  "web-developer-quote-template": {
    title: "Free Web Developer & Agency Project Quote Generator — LedgerMint",
    metaDescription: "Create itemized software & web development project quotes and proposals in seconds.",
    h1: "Free Web Developer & Agency Quote Generator",
    subtitle: "Send transparent milestone-based project estimates that win Tier-1 clients.",
    countryBadge: "💻 Global Tech & Agencies • Multi-Currency",
    defaultCurrency: "$",
    defaultTaxRate: 0,
    guideHeading: "Structuring a High-Converting Project Quote",
    introParagraph: "Break down design, frontend, API integration, and QA phases into clear line items with a 40%–50% upfront deposit schedule.",
    checklist: [
      { label: "Milestone Deliverables", detail: "Prevent scope creep by listing exact deliverables and revision limits." },
    ],
    faq: [
      { q: "Quote vs. Invoice?", a: "Send a Quote before starting work to confirm scope, and an Invoice when milestones are due." },
    ],
  },
};
