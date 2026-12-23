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
