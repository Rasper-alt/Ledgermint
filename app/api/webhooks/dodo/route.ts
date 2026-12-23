import { NextResponse } from "next/server";
import DodoPayments from "dodopayments";
import { createClient } from "@supabase/supabase-js";

export const runtime = "nodejs";

const dodo = new DodoPayments({
  bearerToken: process.env.DODO_PAYMENTS_API_KEY || "",
});

const supabaseAdmin = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL || "https://supabase.co",
  process.env.SUPABASE_SERVICE_ROLE_KEY || "placeholder-key"
);

export async function POST(req: Request) {
  try {
    const rawBody = await req.text();
    const event = dodo.webhooks.unwrap(rawBody, {
      headers: {
        "webhook-id": req.headers.get("webhook-id") || "",
        "webhook-signature": req.headers.get("webhook-signature") || "",
        "webhook-timestamp": req.headers.get("webhook-timestamp") || "",
      },
      key: process.env.DODO_WEBHOOK_SECRET || "",
    });

    const email = String((event.data as any)?.customer?.email || "").toLowerCase().trim();
    const cid = (event.data as any)?.customer?.customer_id || null;

    if (email) {
      if (event.type === "subscription.active" || event.type === "subscription.renewed") {
        const { data: up } = await supabaseAdmin
          .from("profiles")
          .update({ is_pro: true, dodo_customer_id: cid })
          .ilike("email", email)
          .select("id");
        if (!up || up.length === 0) {
          await supabaseAdmin
            .from("pending_pro_emails")
            .upsert({ email, dodo_customer_id: cid });
        }
      } else if (
        ["subscription.cancelled", "subscription.expired", "subscription.failed"].includes(event.type)
      ) {
        await supabaseAdmin.from("profiles").update({ is_pro: false }).ilike("email", email);
        await supabaseAdmin.from("pending_pro_emails").delete().ilike("email", email);
      }
    }

    return NextResponse.json({ received: true });
  } catch {
    return NextResponse.json({ error: "Invalid signature" }, { status: 400 });
  }
}

