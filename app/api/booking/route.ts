import { NextResponse } from "next/server";
import { SLOTS } from "@/lib/site";

export const runtime = "nodejs";

const str = (v: unknown, max = 2000) => (typeof v === "string" ? v.trim().slice(0, max) : "");

export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid JSON" }, { status: 400 });
  }

  const formType = body.formType === "roi" ? "roi" : "estimate";
  const name = str(body.name, 120);
  const phone = str(body.phone, 40);
  const email = str(body.email, 160);
  const date = str(body.date, 10);
  const slot = str(body.slot, 40);
  const details = str(body.details);

  const validSlot = SLOTS.some((s) => s.value === slot);
  const validDate = /^\d{4}-\d{2}-\d{2}$/.test(date) && !Number.isNaN(Date.parse(date));
  const validEmail = /^\S+@\S+\.\S+$/.test(email);

  if (!name || !phone || !validEmail || !validDate || !validSlot) {
    return NextResponse.json({ ok: false, error: "Missing or invalid required fields" }, { status: 400 });
  }

  let payload: Record<string, string>;

  if (formType === "estimate") {
    const service = str(body.service, 120);
    if (!service) {
      return NextResponse.json({ ok: false, error: "Please select a service" }, { status: 400 });
    }
    payload = {
      formType,
      name,
      phone,
      email,
      service,
      date,
      slot,
      details,
      photoNote: str(body.photoNote, 240),
      timestamp: new Date().toISOString(),
    };
  } else {
    const propertyType = str(body.propertyType, 120);
    const budgetRange = str(body.budgetRange, 120);
    const investmentGoal = str(body.investmentGoal, 160);
    if (!propertyType || !budgetRange || !investmentGoal) {
      return NextResponse.json({ ok: false, error: "Please complete all investment fields" }, { status: 400 });
    }
    payload = {
      formType,
      name,
      phone,
      email,
      propertyType,
      budgetRange,
      investmentGoal,
      date,
      slot,
      details,
      timestamp: new Date().toISOString(),
    };
  }

  const url = process.env.GOOGLE_SHEET_URL;
  if (!url) {
    console.info("[booking] GOOGLE_SHEET_URL not set. Received:", payload);
    return NextResponse.json({ ok: true, demo: true, formType });
  }

  try {
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify(payload),
      redirect: "follow",
      cache: "no-store",
    });
    if (!res.ok) throw new Error(`Sheet responded ${res.status}`);
    return NextResponse.json({ ok: true, formType });
  } catch (err) {
    console.error("[booking] Failed to write to Google Sheet:", err);
    return NextResponse.json({ ok: false, error: "Could not save booking" }, { status: 502 });
  }
}
