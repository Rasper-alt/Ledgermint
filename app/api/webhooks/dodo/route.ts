import { NextResponse } from "next/server";
import { createHmac, timingSafeEqual } from "crypto";
import { createClient } from "@supabase/supabase-js";

export const runtime = "nodejs";

const supabaseAdmin = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL || "https://supabase.co",
  process.env.SUPABASE_SERVICE_ROLE_KEY || "placeholder-key"
);

function verifyWebhook(rawBody: string, headers: Headers, secret: string): boolean {
  if (!secret) return false;
  const id = headers.get("webhook-id") || "";
  const timestamp = headers.get("webhook-timestamp") || "";
  const sigHeader = headers.get("webhook-signature") || "";
  if (!id || !timestamp || !sigHeader) return false;

  const cleanSecret = secret.startsWith("whsec_") ? secret.slice(6) : secret;
  const keyBytes = Buffer.from(cleanSecret, "base64");
  const expected = createHmac("sha256", keyBytes)
    .update(`${id}.${timestamp}.${rawBody}`)
    .digest("base64");

  return sigHeader.split(" ").some((part) => {
    const sig = part.includes(",") ? part.split(",")[1] : part;
    if (!sig || sig.length !== expected.length) return false;
    return timingSafeEqual(Buffer.from(sig), Buffer.from(expected));
  });
}

export async function POST(req: Request) {
  try {
    const rawBody = await req.text();
    const secret = process.env.DODO_WEBHOOK_SECRET || "";

    if (!verifyWebhook(rawBody, req.headers, secret)) {
      return NextResponse.json({ error: "Invalid signature" }, { status: 400 });
    }

    const event = JSON.parse(rawBody);
    const email = String(event?.data?.customer?.email || "").toLowerCase().trim();
    const cid = event?.data?.customer?.customer_id || null;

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
    return NextResponse.json({ error: "Webhook error" }, { status: 400 });
  }
}
