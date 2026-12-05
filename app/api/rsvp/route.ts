import { NextRequest, NextResponse } from "next/server";
import { rsvpSchema } from "@/lib/validators";
import { appendRsvpRow } from "@/lib/googleSheets";
import { isRateLimited } from "@/lib/rateLimit";

export async function POST(req: NextRequest) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";

  if (isRateLimited(ip)) {
    return NextResponse.json(
      { ok: false, error: "Too many requests. Please try again shortly." },
      { status: 429 }
    );
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request body." }, { status: 400 });
  }

  const parsed = rsvpSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { ok: false, error: "Please check the form and try again.", issues: parsed.error.flatten() },
      { status: 422 }
    );
  }

  const data = parsed.data;

  // Honeypot: silently accept and drop — never reveal to bots that they were caught.
  if (data.company) {
    return NextResponse.json({ ok: true, referenceId: "ok" });
  }

  const referenceId = `MM-${Date.now().toString(36).toUpperCase()}`;

  try {
    await appendRsvpRow(data, {
      referenceId,
      userAgent: req.headers.get("user-agent") ?? "unknown",
    });
  } catch (err) {
    console.error("[rsvp] Failed to write to Google Sheets:", err);
    return NextResponse.json(
      { ok: false, error: "Something went wrong saving your RSVP. Please try again." },
      { status: 500 }
    );
  }

  return NextResponse.json({ ok: true, referenceId });
}
