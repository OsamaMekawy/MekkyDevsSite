import { appendFile, mkdir } from "node:fs/promises";
import path from "node:path";

/**
 * Registration endpoint. Each valid submission is delivered to ONE of:
 *
 * 1. `REGISTRATION_WEBHOOK_URL` (recommended in production): the JSON payload is
 *    POSTed there. Works with a free Google Apps Script web app that appends rows
 *    to a Google Sheet (see README), or Make / Zapier / n8n / Discord webhooks.
 * 2. Otherwise, a local file `.data/registrations.jsonl` (one JSON object per
 *    line). Good for local development and self-hosted servers with a
 *    persistent disk; serverless hosts have read-only/ephemeral disks, so set
 *    the webhook there.
 *
 * Whatever happens, the visitor can still send the same details on WhatsApp
 * from the form.
 */

const MAX = { name: 100, phone: 25, email: 120, course: 80, courseTitle: 200, message: 1000 };
const RATE_LIMIT = { windowMs: 10 * 60 * 1000, max: 5 };
const hits = new Map<string, number[]>();

function clean(value: unknown, max: number) {
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

function rateLimited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < RATE_LIMIT.windowMs);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > RATE_LIMIT.max;
}

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return Response.json({ ok: false, error: "invalid_json" }, { status: 400 });
  }

  // Honeypot: bots fill the hidden "company" field. Pretend success.
  if (clean(body.company, 100)) return Response.json({ ok: true });

  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (rateLimited(ip)) return Response.json({ ok: false, error: "rate_limited" }, { status: 429 });

  const entry = {
    submittedAt: new Date().toISOString(),
    name: clean(body.name, MAX.name),
    phone: clean(body.phone, MAX.phone),
    email: clean(body.email, MAX.email),
    course: clean(body.course, MAX.course),
    courseTitle: clean(body.courseTitle, MAX.courseTitle),
    format: body.format === "offline" ? "offline" : "online",
    message: clean(body.message, MAX.message),
    locale: body.locale === "en" ? "en" : "ar",
  };

  const invalid: string[] = [];
  if (entry.name.length < 2) invalid.push("name");
  if (!/^\+?[\d\s()-]{8,20}$/.test(entry.phone)) invalid.push("phone");
  if (entry.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(entry.email)) invalid.push("email");
  if (!entry.course) invalid.push("course");
  if (invalid.length) return Response.json({ ok: false, error: "invalid", fields: invalid }, { status: 422 });

  try {
    const webhook = process.env.REGISTRATION_WEBHOOK_URL;
    if (webhook) {
      const res = await fetch(webhook, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(entry),
        redirect: "follow",
        signal: AbortSignal.timeout(10_000),
      });
      if (!res.ok) throw new Error(`Webhook responded with ${res.status}`);
    } else {
      const dir = path.join(process.cwd(), ".data");
      await mkdir(dir, { recursive: true });
      await appendFile(path.join(dir, "registrations.jsonl"), `${JSON.stringify(entry)}\n`, "utf8");
    }
  } catch (error) {
    console.error("[register] failed to store submission", error);
    return Response.json({ ok: false, error: "storage_failed" }, { status: 502 });
  }

  return Response.json({ ok: true });
}
