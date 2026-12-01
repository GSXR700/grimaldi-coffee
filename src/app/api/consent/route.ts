import { promises as fs } from "fs";
import path from "path";
import { NextResponse } from "next/server";
import { checkRateLimit, getClientIp } from "@/lib/rate-limit";
import { consentLogSchema } from "@/lib/validation";

const DATA_DIR = path.join(process.cwd(), "data");
const CONSENT_FILE = path.join(DATA_DIR, "consent-log.json");

export async function POST(request: Request) {
  const ip = getClientIp(request);
  const rl = checkRateLimit(`consent:${ip}`, 30, 60_000);

  if (!rl.allowed) {
    return NextResponse.json(
      { error: "RATE_LIMITED", retryAfterSec: rl.retryAfterSec },
      { status: 429 }
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "INVALID_JSON" }, { status: 400 });
  }

  const parsed = consentLogSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "VALIDATION_ERROR", details: parsed.error.flatten() },
      { status: 400 }
    );
  }

  const entry = {
    ...parsed.data,
    recordedAt: new Date().toISOString(),
  };

  try {
    await fs.mkdir(DATA_DIR, { recursive: true });
    let existing: unknown[] = [];
    try {
      const raw = await fs.readFile(CONSENT_FILE, "utf8");
      const parsedFile = JSON.parse(raw) as unknown;
      if (Array.isArray(parsedFile)) {
        existing = parsedFile.slice(-200);
      }
    } catch {
      existing = [];
    }
    existing.push(entry);
    await fs.writeFile(CONSENT_FILE, JSON.stringify(existing, null, 2), "utf8");
  } catch {
    // Non-blocking audit persistence
  }

  return NextResponse.json({ ok: true, entry }, { status: 201 });
}
