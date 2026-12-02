import { NextResponse } from "next/server";
import { checkDbHealth } from "@/lib/db";

export const dynamic = "force-dynamic";

/**
 * Container and reverse-proxy health endpoint.
 */
export async function GET() {
  try {
    const database = await checkDbHealth();
    return NextResponse.json({ ok: true, database }, { status: 200 });
  } catch (error) {
    console.error("Healthcheck database failure:", error);
    return NextResponse.json({ ok: false, database: "error" }, { status: 503 });
  }
}
