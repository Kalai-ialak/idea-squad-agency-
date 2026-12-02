import { NextResponse } from "next/server";
import { isDatabaseConfigured, saveEnquiry } from "@/lib/db";

export const dynamic = "force-dynamic";

type Payload = {
  name?: string;
  company?: string;
  email?: string;
  phone?: string;
  service?: string;
  budget?: string;
  details?: string;
};

const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/**
 * Enquiry endpoint.
 *
 * Persists enquiries in PostgreSQL when DATABASE_URL is configured and
 * optionally forwards them to CONTACT_WEBHOOK_URL. If neither is configured,
 * responds 501 "not_configured" — it never pretends a message was delivered.
 */
export async function POST(request: Request) {
  let body: Payload;
  try {
    body = (await request.json()) as Payload;
  } catch {
    return NextResponse.json({ code: "invalid_json" }, { status: 400 });
  }

  const name = body.name?.trim() ?? "";
  const company = body.company?.trim() ?? "";
  const email = body.email?.trim() ?? "";
  const phone = body.phone?.trim() ?? "";
  const service = body.service?.trim() ?? "";
  const budget = body.budget?.trim() ?? "";
  const details = body.details?.trim() ?? "";

  if (name.length < 2 || !emailRe.test(email) || details.length < 10) {
    return NextResponse.json({ code: "invalid_input" }, { status: 422 });
  }

  const dbReady = isDatabaseConfigured();
  const webhook = process.env.CONTACT_WEBHOOK_URL?.trim();

  if (!dbReady && !webhook) {
    return NextResponse.json({ code: "not_configured" }, { status: 501 });
  }

  let savedId: number | undefined;
  if (dbReady) {
    try {
      const saved = await saveEnquiry({
        name,
        company,
        email,
        phone,
        service,
        budget,
        details,
      });
      savedId = saved.id;
    } catch (error) {
      console.error("Failed to save enquiry to PostgreSQL:", error);
      return NextResponse.json({ code: "database_error" }, { status: 500 });
    }
  }

  if (webhook) {
    try {
      const res = await fetch(webhook, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          source: "idea-squad-website",
          receivedAt: new Date().toISOString(),
          enquiryId: savedId,
          name,
          company,
          email,
          phone,
          service,
          budget,
          details,
        }),
      });
      if (!res.ok && !dbReady) {
        return NextResponse.json({ code: "upstream_error" }, { status: 502 });
      }
    } catch {
      if (!dbReady) {
        return NextResponse.json({ code: "upstream_error" }, { status: 502 });
      }
    }
  }

  return NextResponse.json({ code: "ok", id: savedId });
}
