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
   "eu-reverse-charge-vat-invoice": {
    title: "Free EU Reverse Charge VAT Invoice Generator (EUR €) – LedgerMint",
    metaDescription: "Create compliant European Union B2B reverse-charge VAT PDF invoices in EUR (€) for Germany, Netherlands, Ireland, and France in seconds.",
    h1: "Free EU Reverse Charge VAT Invoice Generator",
    subtitle: "Generate compliant cross-border European B2B invoices in EUR (€) with 0% reverse-charge VAT notes.",
    countryBadge: "🇪🇺 European Union • EUR (€)",
    defaultCurrency: "€",
    defaultTaxRate: 0,
    guideHeading: "EU Intra-Community Reverse Charge VAT Rules",
    introParagraph: "When billing VAT-registered business clients in another EU member state, freelancers set VAT to 0% and include both VAT identification numbers plus a reverse-charge notice.",
    checklist: [
      { label: "Both EU VAT Numbers", detail: "Display both your supplier VAT ID and your client's verified VIES VAT number." },
      { label: "Reverse Charge Notice", detail: "Include 'Reverse charge – Article 196 Council Directive 2006/112/EC' in the notes." }
    ],
    faq: [
      { q: "When do I charge 0% reverse-charge VAT in the EU?", a: "Whenever you supply B2B services from one EU country to a VAT-registered business in another EU member state." }
    ]
  },
  "international-usd-freelancer-invoice": {
    title: "Free International USD Freelancer Invoice Generator – LedgerMint",
    metaDescription: "Create professional USD ($) invoices for US & global clients with SWIFT/IBAN or local US routing details. Ideal for remote contractors worldwide.",
    h1: "Free International USD Freelancer Invoice Generator",
    subtitle: "Bill US and international clients in USD ($) with clear cross-border wire and local receiving details.",
    countryBadge: "🌍 Global Remote • USD ($)",
    defaultCurrency: "$",
    defaultTaxRate: 0,
    guideHeading: "How to Get Paid Faster by US & Global Clients",
    introParagraph: "Remote contractors billing US or international companies in USD should include clear payment terms, zero-ambiguity currency labels, and local USD routing details to avoid costly SWIFT intermediary deductions.",
    checklist: [
      { label: "Specify Currency as USD ($)", detail: "Explicitly mark amounts in United States Dollars (USD) to prevent currency conversion disputes." },
      { label: "Local USD Receiving Details", detail: "Add ACH routing/account details or IBAN/SWIFT details in the payment notes for fast settlement." }
    ],
    faq: [
      { q: "Do non-US freelancers charge US sales tax?", a: "Generally no—foreign independent contractors performing services outside the United States typically invoice at 0% tax and submit Form W-8BEN to their US client." }
    ]
  },
  "consulting-retainer-invoice-template": {
    title: "Free Consulting & Monthly Retainer Invoice Generator – LedgerMint",
    metaDescription: "Generate polished monthly retainer and advisory PDF invoices in USD, GBP, EUR, CAD, or AUD with custom brand colors and zero signup.",
    h1: "Free Consulting & Retainer Invoice Generator",
    subtitle: "Create executive-ready monthly retainer and advisory invoices in seconds with custom brand colors.",
    countryBadge: "💼 Consultants & Advisors • Multi-Currency",
    defaultCurrency: "$",
    defaultTaxRate: 0,
    guideHeading: "Best Practices for Monthly Retainer Invoicing",
    introParagraph: "Independent consultants and fractional executives get paid fastest when retainer invoices clearly state the billing period, included advisory hours or deliverables, and Net-7 or Due-on-Receipt terms.",
    checklist: [
      { label: "Clear Billing Period", detail: "State the exact service month (e.g., 'Monthly Strategy Retainer – January 2027') on the top line item." },
      { label: "Out-of-Scope Add-Ons", detail: "Separate any additional workshop days or rush deliverables onto distinct line items." }
    ],
    faq: [
      { q: "Should consulting retainers be billed upfront or in arrears?", a: "Most independent consultants bill monthly retainers upfront on the 1st of each month with Net-7 payment terms." }
    ]
  },
  "video-editor-creator-invoice": {
    title: "Free Video Editor & Content Creator Invoice Generator – LedgerMint",
    metaDescription: "Create clean PDF invoices for YouTube video editing, thumbnail design, UGC, and sponsorship deals in USD, GBP, EUR, CAD, or AUD.",
    h1: "Free Video Editor & Creator Invoice Generator",
    subtitle: "Bill YouTube channels, agencies, and brand sponsors in seconds with itemized edit & revision rates.",
    countryBadge: "🎬 Creators & Editors • Multi-Currency",
    defaultCurrency: "$",
    defaultTaxRate: 0,
    guideHeading: "How Freelance Editors & Creators Structure Invoices",
    introParagraph: "Video editors, motion designers, and UGC creators avoid payment delays by breaking down per-video rates, short-form packages, and extra revision rounds clearly before sending final exports.",
    checklist: [
      { label: "Itemize Long-Form vs. Shorts", detail: "List long-form edits, Reels/TikToks, and thumbnail packages separately for instant client approval." },
      { label: "Usage & Licensing Terms", detail: "Note paid ad usage rights or raw project file delivery terms directly in the invoice notes." }
    ],
    faq: [
      { q: "How should I bill brand sponsorships?", a: "Include the campaign name, deliverable publish dates, and a 50% upfront deposit line item for first-time sponsors." }
    ]
  },
  "upwork-direct-client-invoice": {
    title: "Free Direct Client Invoice Generator for Freelancers – LedgerMint",
    metaDescription: "Transitioning repeat clients off marketplaces? Generate clean, zero-fee PDF invoices in USD, GBP, EUR, CAD, or AUD with no signup required.",
    h1: "Free Direct Client Invoice Generator",
    subtitle: "Send clean, professional invoices to direct clients in 15 seconds with zero platform commissions.",
    countryBadge: "🚀 Independent Freelancers • Multi-Currency",
    defaultCurrency: "$",
    defaultTaxRate: 0,
    guideHeading: "Moving Repeat Clients to Direct Billing Smoothly",
    introParagraph: "When working with long-term direct clients outside freelance marketplaces, sending a clean, itemized PDF invoice with clear Net-15 payment instructions keeps your workflow professional and fee-free.",
    checklist: [
      { label: "Itemized Milestone Summary", detail: "Summarize completed deliverables clearly so client accounting teams approve payment on the first review." },
      { label: "Zero-Friction Payment Notes", detail: "Include direct bank transfer or multi-currency receiving details so clients can pay without creating new accounts." }
    ],
    faq: [
      { q: "What payment terms work best for direct freelance clients?", a: "Net-15 is the industry standard for established direct clients, while 50% upfront / 50% on delivery works best for new projects." }
    ]
  },

};
