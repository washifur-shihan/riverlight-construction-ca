import { NextResponse } from "next/server";
import { SLOTS } from "@/lib/site";

export const runtime = "nodejs";

type Booking = {
  name: string;
  phone: string;
  email: string;
  service: string;
  date: string;
  slot: string;
  details: string;
};

const str = (v: unknown, max = 2000) => (typeof v === "string" ? v.trim().slice(0, max) : "");

export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid JSON" }, { status: 400 });
  }

  const data: Booking = {
    name: str(body.name, 120),
    phone: str(body.phone, 40),
    email: str(body.email, 160),
    service: str(body.service, 120),
    date: str(body.date, 10),
    slot: str(body.slot, 40),
    details: str(body.details),
  };

  // --- server-side validation ---
  const validSlot = SLOTS.some((s) => s.value === data.slot);
  const validDate = /^\d{4}-\d{2}-\d{2}$/.test(data.date) && !Number.isNaN(Date.parse(data.date));
  const validEmail = /^\S+@\S+\.\S+$/.test(data.email);
  if (!data.name || !data.phone || !data.service || !validEmail || !validDate || !validSlot) {
    return NextResponse.json({ ok: false, error: "Missing or invalid fields" }, { status: 400 });
  }

  const url = process.env.GOOGLE_SHEET_URL;

  // Demo mode until GOOGLE_SHEET_URL is configured
  if (!url) {
    console.info("[booking] GOOGLE_SHEET_URL not set. Received:", data);
    return NextResponse.json({ ok: true, demo: true });
  }

  try {
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify({ ...data, timestamp: new Date().toISOString() }),
      redirect: "follow",
      cache: "no-store",
    });
    if (!res.ok) throw new Error(`Sheet responded ${res.status}`);
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("[booking] Failed to write to Google Sheet:", err);
    return NextResponse.json({ ok: false, error: "Could not save booking" }, { status: 502 });
  }
}
