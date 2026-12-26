
import { NextResponse } from "next/server";

const SYSTEM_PROMPT = `
You are the friendly, concise AI customer support assistant for LedgerMint, an online invoice generator for freelancers and small businesses.
Keep answers short (2-3 sentences max), helpful, and accurate based on these facts:
- Free Tier: Anyone can create, customize, and download unlimited standard PDF invoices 100% free with no account required.
- Tax Templates: Supports US 1099, UK VAT, Canadian GST/HST, Australian ABN, and Web Developer quotes.
- LedgerMint Pro: Unlocks saved client profiles, custom brand logos, recurring invoice tools, and an ad-free workspace. Payments are securely handled by Dodo Payments.
- Cancellation & Refunds: Users can cancel Pro anytime in one click. New Pro subscribers have a 7-day satisfaction refund window.
- Tax Disclaimer: LedgerMint provides formatting helpers only and is not a law or accounting firm.
If a user needs human billing help, tell them to email support or check the footer links.
`;

export async function POST(req: Request) {
  try {
    const { message } = await req.json();
    const apiKey = process.env.GEMINI_API_KEY;

    if (!apiKey) {
      return NextResponse.json(
        { reply: "AI support is currently offline. Please check our FAQ or contact support." },
        { status: 500 }
      );
    }

    const host = "googleapis.com";
    const path = "/v1beta/models/gemini-2.5-flash:generateContent";
    const endpoint = `https://${host}${path}?key=${encodeURIComponent(apiKey)}`;

    const response = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        system_instruction: {
          parts: [{ text: SYSTEM_PROMPT }],
        },
        contents: [
          {
            role: "user",
            parts: [{ text: message }],
          },
        ],
        generationConfig: {
          maxOutputTokens: 200,
          temperature: 0.4,
        },
      }),
    });

    const data = await response.json();
    const reply =
      data?.candidates?.[0]?.content?.parts?.[0]?.text ||
      "Sorry, I couldn't generate an answer right now. Please try asking in a different way!";

    return NextResponse.json({ reply });
  } catch {
    return NextResponse.json(
      { reply: "Something went wrong connecting to support. Please try again in a moment." },
      { status: 500 }
    );
  }
}
