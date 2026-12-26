
"use client";
import React, { useState, useEffect } from "react";
import { jsPDF } from "jspdf";
import { createClient } from "@/lib/core";
import {
  FileText, Calculator, Sparkles, Download, Lock, Plus, Trash2,
  Mail, CheckCircle2, Users, BookmarkPlus, Star, Wand2,
} from "lucide-react";

const ACCENT_THEMES = [
  { name: "Emerald", hex: "#059669", ring: "bg-emerald-600" },
  { name: "Ocean", hex: "#2563eb", ring: "bg-blue-600" },
  { name: "Indigo", hex: "#4f46e5", ring: "bg-indigo-600" },
  { name: "Slate", hex: "#0f172a", ring: "bg-slate-900" },
  { name: "Crimson", hex: "#e11d48", ring: "bg-rose-600" },
];

export function BrandLogo({ className = "", darkText = false }: { className?: string; darkText?: boolean }) {
  return (
    <div className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
        <rect width="32" height="32" rx="9" fill="#059669" />
        <path d="M10 8.5C10 7.7 10.7 7 11.5 7H20.5C21.3 7 22 7.7 22 8.5V24.2L19.3 22.6L16 24.5L12.7 22.6L10 24.2V8.5Z" fill="white" />
        <path d="M13.3 15.2L15.1 17L18.9 13.2" stroke="#059669" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <span className={`text-xl font-extrabold tracking-tight ${darkText ? "text-slate-900" : "text-white"}`}>
        Ledger<span className="text-emerald-400">Mint</span>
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
 if (sent) return <span className="text-xs font-bold text-emerald-400">✓ Check email for login link!</span>;

  return showInput ? (
    <form
      onSubmit={async (e) => {
        e.preventDefault();
        await supabase.auth.signInWithOtp({ email: email.toLowerCase().trim(), options: { emailRedirectTo: window.location.origin } });
        setSent(true);
      }}
      className="flex items-center gap-1.5"
    >
      <input
        type="email"
        required
        placeholder="Your email..."
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        className="border border-slate-600 bg-slate-900 text-white placeholder:text-slate-400 rounded-lg px-2.5 py-1 text-xs w-36 outline-none focus:border-emerald-400"
      />
      <button type="submit" className="bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold px-2.5 py-1 rounded-lg">
        Send
      </button>
    </form>
  ) : (
    <button
      onClick={() => setShowInput(true)}
      className="text-xs font-bold text-slate-200 hover:text-emerald-400 border border-slate-700 hover:border-emerald-400/60 bg-slate-900/70 px-3 py-1.5 rounded-xl transition"
    >
      Member Login
    </button>
  );



export function AdSlot({ isPro = false, variant = "leaderboard" }: { isPro?: boolean; variant?: "leaderboard" | "affiliate" }) {
  useEffect(() => {
    if (isPro || variant !== "leaderboard") return;
    try { ((window as any).adsbygoogle = (window as any).adsbygoogle || []).push({}); } catch {}
  }, [isPro, variant]);

  if (isPro) return null;

  if (variant === "affiliate") {
    return (
      <div className="my-6 bg-gradient-to-r from-slate-900 via-slate-800 to-emerald-950 text-white rounded-2xl p-5 shadow-md flex flex-col sm:flex-row items-center justify-between gap-4">
        <div>
          <span className="text-[10px] font-bold uppercase bg-emerald-500/20 text-emerald-300 px-2.5 py-0.5 rounded-full">Partner Offer</span>
          <h4 className="font-bold text-sm mt-1">Receive International Client Payments with Real Exchange Rates</h4>
          <p className="text-xs text-slate-300">Get USD, GBP, EUR, CAD &amp; AUD bank details with Wise Business.</p>
        </div>
        <a href="https://wise.com" target="_blank" rel="noopener noreferrer sponsored" className="shrink-0 bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-extrabold px-4 py-2.5 rounded-xl transition">
          Open Free Account →
        </a>
      </div>
    );
  }

  return (
    <div className="my-5 rounded-2xl border border-slate-200/80 bg-white/80 p-2.5 text-center shadow-sm">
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
  const [downloadedTip, setDownloadedTip] = useState(false);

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

  const fillSampleInvoice = () => {
    setTab("invoice");
    setBizName("PixelCraft Digital LLC");
    setBizEmail("hello@pixelcraft.studio");
    setClientName("Horizon Ventures Ltd.");
    setClientEmail("finance@horizonventures.io");
    setDocNum(`INV-2026-${Math.floor(100 + Math.random() * 900)}`);
    setItems([
      { description: "Next.js SaaS Landing Page & UI Kit", qty: 1, rate: 2400 },
      { description: "Stripe & Webhook API Integration", qty: 6, rate: 110 },
      { description: "Technical SEO & Performance Audit", qty: 1, rate: 450 },
    ]);
    setNotes("Payment due within 14 days via ACH, Wire, or Wise Business transfer.");
  };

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
      setDownloadedTip(true);
    }
    doc.save(`${docNum}.pdf`);
  };

  const net = Math.max(0, income - expenses);
  const estTax = country === "US" ? net * 0.9235 * 0.153 + Math.max(0, net - 14600) * 0.18 : Math.max(0, net - 12570) * 0.26;

  return (
    <div className="rounded-3xl bg-gradient-to-b from-emerald-50/80 via-slate-50 to-slate-100/80 p-4 sm:p-6 border border-slate-200/80 shadow-inner space-y-6">
      <AdSlot isPro={isPro} variant="leaderboard" />

      {/* Top Interactive Mode & Quick Action Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 bg-white/95 backdrop-blur p-2.5 rounded-2xl border border-slate-200/90 shadow-sm">
        <div className="flex flex-wrap gap-1.5">
          {[
            { id: "invoice", label: "Invoice", Icon: FileText },
            { id: "quote", label: "Quote", Icon: Sparkles },
            { id: "tax", label: "Tax Estimator", Icon: Calculator },
          ].map(({ id, label, Icon }) => (
            <button
              key={id}
              onClick={() => setTab(id as any)}
              className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-bold transition ${tab === id ? "bg-slate-900 text-white shadow-sm" : "text-slate-600 hover:bg-slate-100"}`}
            >
              <Icon className="w-4 h-4 text-emerald-400" /> {label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={fillSampleInvoice}
            className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-700 bg-slate-100 hover:bg-slate-200/80 px-3 py-1.5 rounded-xl transition"
          >
            <Wand2 className="w-3.5 h-3.5 text-emerald-600" /> Fill Sample
          </button>

          {isPro ? (
            <span className="inline-flex items-center gap-1 bg-emerald-100 text-emerald-900 text-xs font-extrabold px-3 py-1.5 rounded-xl">
              <CheckCircle2 className="w-3.5 h-3.5" /> PRO ACTIVE
            </span>
          ) : (
            <a href="/pricing" className="text-xs font-extrabold text-white bg-emerald-600 hover:bg-emerald-500 px-3.5 py-1.5 rounded-xl shadow-sm transition">
              14-Day Free Trial →
            </a>
          )}
        </div>
      </div>

      {tab === "tax" ? (
        <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-md grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-4">
            <div className="flex gap-2">
              <button onClick={() => setCountry("US")} className={`px-3 py-1.5 text-xs font-bold rounded-lg border transition ${country === "US" ? "bg-slate-900 text-white" : "hover:bg-slate-50"}`}>🇺🇸 US 1099</button>
              <button onClick={() => setCountry("UK")} className={`px-3 py-1.5 text-xs font-bold rounded-lg border transition ${country === "UK" ? "bg-slate-900 text-white" : "hover:bg-slate-50"}`}>🇬🇧 UK Sole Trader</button>
            </div>
            <div>
              <label className="text-xs font-bold uppercase text-slate-600">Annual Gross Income</label>
              <input type="number" value={income} onChange={(e) => setIncome(Number(e.target.value))} className="mt-1 w-full border rounded-xl p-2.5 font-bold focus:ring-2 focus:ring-emerald-500 outline-none" />
            </div>
            <div>
              <label className="text-xs font-bold uppercase text-slate-600">Business Expenses</label>
              <input type="number" value={expenses} onChange={(e) => setExpenses(Number(e.target.value))} className="mt-1 w-full border rounded-xl p-2.5 font-bold focus:ring-2 focus:ring-emerald-500 outline-none" />
            </div>
          </div>
          <div className="bg-gradient-to-br from-slate-900 to-slate-800 text-white rounded-2xl p-6 flex flex-col justify-between shadow-lg">
            <div>
              <div className="text-xs font-bold uppercase text-emerald-400">Estimated Annual Tax Reserve</div>
              <div className="text-4xl font-extrabold mt-2">{country === "US" ? "$" : "£"}{Math.round(estTax).toLocaleString()}</div>
              <p className="text-xs text-slate-300 mt-2">Set aside ~{income > 0 ? Math.round((estTax / income) * 100) : 0}% of each invoice.</p>
            </div>
            <button onClick={() => setTab("invoice")} className="mt-4 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-extrabold py-2.5 rounded-xl text-sm transition">Create Invoice →</button>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-7 bg-white border border-slate-200 rounded-2xl p-5 shadow-md space-y-4">
            {/* Interactive Theme Swatches & Pro Controls */}
            <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-100">
              <div className="flex items-center gap-2">
                <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">Theme:</span>
                <div className="flex items-center gap-1.5">
                  {ACCENT_THEMES.map((t) => (
                    <button
                      key={t.name}
                      type="button"
                      title={t.name}
                      onClick={() => setBrandColor(t.hex)}
                      className={`w-5 h-5 rounded-full transition-transform ${t.ring} ${brandColor === t.hex ? "scale-110 ring-2 ring-slate-900 ring-offset-1" : "opacity-75 hover:opacity-100"}`}
                    />
                  ))}
                </div>
              </div>

              {isPro ? (
                <div className="flex items-center gap-2">
                  {clients.length > 0 && (
                    <select onChange={(e) => { const f = clients.find((c) => c.id === e.target.value); if (f) { setClientName(f.name); setCurrency(f.default_currency); } }} defaultValue="" className="border rounded-lg px-2 py-1 text-xs">
                      <option value="" disabled>Load Client</option>
                      {clients.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
                    </select>
                  )}
                  <label className="cursor-pointer text-xs font-bold bg-slate-100 px-2.5 py-1 rounded-lg">
                    {logoUrl ? "Logo ✓" : "+ Logo"}
                    <input type="file" accept="image/*" onChange={(e) => { const f = e.target.files?.[0]; if (!f) return; const r = new FileReader(); r.onload = () => setLogoUrl(r.result as string); r.readAsDataURL(f); }} className="hidden" />
                  </label>
                </div>
              ) : (
                <a href="/pricing" className="text-xs font-bold text-slate-500 hover:text-emerald-700"><Users className="w-3.5 h-3.5 inline" /> Logo &amp; Saved Clients (Pro)</a>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="text-xs font-bold uppercase text-slate-600">Your Business</label>
                <input value={bizName} onChange={(e) => setBizName(e.target.value)} className="mt-1 w-full border rounded-xl p-2 text-sm focus:border-emerald-500 outline-none" />
              </div>
              <div>
                <div className="flex justify-between">
                  <label className="text-xs font-bold uppercase text-slate-600">Client Name</label>
                  {isPro && userId && (
                    <button type="button" onClick={async () => { const { data } = await supabase.from("clients").insert({ user_id: userId, name: clientName, email: clientEmail, default_currency: currency }).select().single(); if (data) setClients([data, ...clients]); }} className="text-[11px] font-bold text-emerald-700"><BookmarkPlus className="w-3 h-3 inline" /> Save</button>
                  )}
                </div>
                <input value={clientName} onChange={(e) => setClientName(e.target.value)} className="mt-1 w-full border rounded-xl p-2 text-sm focus:border-emerald-500 outline-none" />
              </div>
              <div>
                <label className="text-xs font-bold uppercase text-slate-600">Document #</label>
                <input value={docNum} onChange={(e) => setDocNum(e.target.value)} className="mt-1 w-full border rounded-xl p-2 text-sm focus:border-emerald-500 outline-none" />
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="text-xs font-bold uppercase text-slate-600">Currency</label>
                  <select value={currency} onChange={(e) => setCurrency(e.target.value)} className="mt-1 w-full border rounded-xl p-2 text-sm">
                    <option value="$">USD ($)</option>
                    <option value="£">GBP (£)</option>
                    <option value="€">EUR (€)</option>
                    <option value="CA$">CAD (CA$)</option>
                    <option value="A$">AUD (A$)</option>
                  </select>
                </div>
                <div>
                  <label className="text-xs font-bold uppercase text-slate-600">Tax %</label>
                  <input type="number" value={taxRate} onChange={(e) => setTaxRate(Number(e.target.value))} className="mt-1 w-full border rounded-xl p-2 text-sm" />
                </div>
              </div>
            </div>

            <div className="space-y-2">
              {items.map((it, idx) => (
                <div key={idx} className="grid grid-cols-12 gap-1.5 items-center">
                  <input value={it.description} onChange={(e) => { const n = [...items]; n[idx].description = e.target.value; setItems(n); }} className="col-span-6 border rounded-xl p-2 text-sm" />
                  <input type="number" value={it.qty} onChange={(e) => { const n = [...items]; n[idx].qty = Number(e.target.value); setItems(n); }} className="col-span-2 border rounded-xl p-2 text-sm" />
                  <input type="number" value={it.rate} onChange={(e) => { const n = [...items]; n[idx].rate = Number(e.target.value); setItems(n); }} className="col-span-3 border rounded-xl p-2 text-sm" />
                  <button onClick={() => setItems(items.filter((_, i) => i !== idx))} className="col-span-1 text-slate-400 hover:text-red-500 flex justify-center"><Trash2 className="w-4 h-4" /></button>
                </div>
              ))}
              <button onClick={() => setItems([...items, { description: "", qty: 1, rate: 0 }])} className="text-xs font-extrabold text-emerald-700 hover:text-emerald-600"><Plus className="w-3.5 h-3.5 inline" /> Add Item</button>
            </div>

            <div className="pt-3 border-t flex flex-wrap gap-2">
              <button onClick={downloadPDF} style={{ backgroundColor: brandColor }} className="flex-1 hover:opacity-95 text-white font-extrabold py-2.5 px-4 rounded-xl text-sm shadow-sm transition">
                <Download className="w-4 h-4 inline mr-1" /> Download PDF
              </button>
              {isPro ? (
                <button onClick={() => setEmailPreview(`Subject: ${docNum} from ${bizName}\n\nHi ${clientName},\nPlease find attached ${docNum} for ${currency}${total.toFixed(2)} due ${dueDate}.\n\nThanks,\n${bizName}`)} className="bg-slate-900 text-white text-xs font-bold px-4 py-2.5 rounded-xl"><Mail className="w-4 h-4 inline mr-1" /> Copy Email</button>
              ) : (
                <a href="/pricing" className="border border-slate-300 hover:bg-slate-50 text-xs font-bold px-4 py-2.5 rounded-xl flex items-center gap-1"><Lock className="w-3.5 h-3.5" /> Remove Watermark</a>
              )}
            </div>

            {downloadedTip && !isPro && (
              <div className="rounded-xl border border-emerald-200 bg-emerald-50/90 p-3.5 text-xs flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                <div>
                  <p className="font-bold text-emerald-950">💸 PDF Downloaded! Getting paid by an overseas client?</p>
                  <p className="text-slate-600 mt-0.5">Receive USD, GBP, EUR, CAD &amp; AUD with local bank details and low FX fees.</p>
                </div>
                <a href="https://wise.com" target="_blank" rel="noopener noreferrer sponsored" className="shrink-0 bg-emerald-600 hover:bg-emerald-700 text-white font-bold px-3 py-2 rounded-lg">
                  Get Wise Business →
                </a>
              </div>
            )}

            {emailPreview && <pre className="bg-slate-50 border p-3 rounded-xl text-xs whitespace-pre-wrap font-sans">{emailPreview}</pre>}
          </div>

          {/* Live Document Preview */}
          <div className="lg:col-span-5 bg-white border border-slate-200 rounded-2xl shadow-lg overflow-hidden">
            <div style={{ backgroundColor: brandColor }} className="h-3 w-full transition-colors" />
            <div className="p-6 space-y-4 text-sm">
              <div className="flex justify-between">
                <div>
                  <div style={{ color: brandColor }} className="text-[10px] font-extrabold uppercase tracking-wider">Live Preview</div>
                  <div className="text-xl font-extrabold text-slate-900">{tab === "quote" ? "PROJECT QUOTE" : "INVOICE"}</div>
                </div>
                <div className="text-right text-xs text-slate-500">
                  <div className="font-bold text-slate-900">{docNum}</div>
                  <div>Due: {dueDate}</div>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3 text-xs border-y border-slate-100 py-3">
                <div><span className="text-slate-400 font-bold">FROM</span><div className="font-bold text-slate-800">{bizName}</div></div>
                <div><span className="text-slate-400 font-bold">TO</span><div className="font-bold text-slate-800">{clientName}</div></div>
              </div>
              <div className="space-y-1.5 text-xs">
                {items.map((it, i) => (
                  <div key={i} className="flex justify-between py-0.5">
                    <span className="text-slate-700">{it.description || "Item"} × {it.qty}</span>
                    <span className="font-bold text-slate-900">{currency}{(it.qty * it.rate).toFixed(2)}</span>
                  </div>
                ))}
              </div>
              <div className="border-t border-slate-100 pt-3 flex justify-between items-center bg-slate-50/70 -mx-6 -mb-6 px-6 py-4">
                <span className="text-xs font-extrabold text-slate-500">TOTAL DUE</span>
                <span style={{ color: brandColor }} className="text-2xl font-extrabold transition-colors">{currency}{total.toFixed(2)}</span>
              </div>
            </div>
          </div>
        </div>
      )}

      <AdSlot isPro={isPro} variant="affiliate" />
    </div>
  );
}

export function ReviewSection() {
  const supabase = createClient();
  const [reviews, setReviews] = useState<any[]>([]);
  const [name, setName] = useState("");
  const [role, setRole] = useState("Freelancer");
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");
  const [done, setDone] = useState(false);

  const load = () => {
    supabase.from("reviews").select("*").eq("is_approved", true).order("created_at", { ascending: false }).limit(6).then(({ data }) => { if (data) setReviews(data); });
  };
  useEffect(load, []);

  return (
    <section className="my-12 bg-white border border-slate-200 rounded-2xl p-6 shadow-md space-y-6">
      <h2 className="text-xl font-extrabold text-slate-900">Verified User Reviews</h2>
      {reviews.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {reviews.map((r) => (
            <div key={r.id} className="bg-slate-50 border border-slate-200/80 rounded-xl p-4 text-xs space-y-2">
              <div className="flex gap-0.5">{Array.from({ length: r.rating }).map((_, i) => <Star key={i} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />)}</div>
              <p className="text-slate-700">&ldquo;{r.comment}&rdquo;</p>
              <div className="font-bold text-slate-900">{r.user_name} <span className="font-normal text-slate-500">• {r.role_title}</span></div>
            </div>
          ))}
        </div>
      )}
      {done ? (
        <div className="text-xs font-bold text-emerald-700 bg-emerald-50 p-3 rounded-xl">✓ Review published!</div>
      ) : (
        <form
          onSubmit={async (e) => {
            e.preventDefault();
            const { error } = await supabase.from("reviews").insert({ user_name: name.trim(), role_title: role.trim(), rating, comment: comment.trim() });
            if (!error) { setDone(true); load(); }
          }}
          className="grid grid-cols-1 sm:grid-cols-4 gap-2 pt-3 border-t"
        >
          <input required placeholder="Your Name" value={name} onChange={(e) => setName(e.target.value)} className="border rounded-xl px-3 py-2 text-xs" />
          <input placeholder="Role (e.g. UK Designer)" value={role} onChange={(e) => setRole(e.target.value)} className="border rounded-xl px-3 py-2 text-xs" />
          <select value={rating} onChange={(e) => setRating(Number(e.target.value))} className="border rounded-xl px-3 py-2 text-xs font-bold">
            <option value={5}>⭐⭐⭐⭐⭐ (5/5)</option>
            <option value={4}>⭐⭐⭐⭐ (4/5)</option>
            <option value={3}>⭐⭐⭐ (3/5)</option>
          </select>
          <div className="flex gap-2">
            <input required placeholder="Your feedback..." value={comment} onChange={(e) => setComment(e.target.value)} className="flex-1 border rounded-xl px-3 py-2 text-xs" />
            <button type="submit" className="bg-slate-900 text-white text-xs font-bold px-4 py-2 rounded-xl">Post</button>
          </div>
        </form>
      )}
    </section>
  );
}
