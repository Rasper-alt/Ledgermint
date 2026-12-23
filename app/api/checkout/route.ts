import { NextResponse } from "next/server";
import DodoPayments from "dodopayments";

export const runtime = "nodejs";

export async function POST(req: Request) {
  try {
    const apiKey = process.env.DODO_PAYMENTS_API_KEY;
    if (!apiKey) {
      return NextResponse.json(
        { error: "Payment gateway is configuring. Please try again shortly." },
        { status: 503 }
      );
    }

    const client = new DodoPayments({
      bearerToken: apiKey,
      environment: process.env.NODE_ENV === "production" ? "live_mode" : "test_mode",
    });

    const body = await req.json();
    const email = String(body?.email || "").toLowerCase().trim();
    const name = String(body?.name || "Freelancer").trim();
    if (!email.includes("@")) {
      return NextResponse.json({ error: "Valid email required." }, { status: 400 });
    }

    const session = await client.checkoutSessions.create({
      product_cart: [{ product_id: process.env.DODO_PRO_PRODUCT_ID || "", quantity: 1 }],
      ...(body?.withTrial ? { subscription_data: { trial_period_days: 14 } } : {}),
      customer: { email, name },
      return_url: `${process.env.NEXT_PUBLIC_APP_URL}/success`,
    });

    return NextResponse.json({ checkout_url: session.checkout_url });
  } catch (err: any) {
    return NextResponse.json({ error: err?.message || "Checkout failed" }, { status: 500 });
  }
}

