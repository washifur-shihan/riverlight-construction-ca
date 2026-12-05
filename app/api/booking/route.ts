import { NextResponse } from "next/server";
import { SLOTS } from "@/lib/site";

export const runtime = "nodejs";

const DEFAULT_NOTIFY_EMAIL = "roveniq.technologies@gmail.com";

const str = (v: unknown, max = 2000) => (typeof v === "string" ? v.trim().slice(0, max) : "");

function formatSummary(payload: Record<string, string>) {
  const isRoi = payload.formType === "roi";
  const lines = isRoi
    ? [
        "Appointment Type: Investment ROI Appointment",
        `Name: ${payload.name}`,
        `Phone: ${payload.phone}`,
        `Email: ${payload.email}`,
        `Property Type: ${payload.propertyType}`,
        `Capital / Budget Range: ${payload.budgetRange}`,
        `Primary Investment Goal: ${payload.investmentGoal}`,
        `Preferred Date: ${payload.date}`,
        `Time Slot: ${payload.slot}`,
        `Notes: ${payload.details || "—"}`,
      ]
    : [
        "Appointment Type: Free Estimate",
        `Name: ${payload.name}`,
        `Phone: ${payload.phone}`,
        `Email: ${payload.email}`,
        `Service: ${payload.service}`,
        `Preferred Date: ${payload.date}`,
        `Time Slot: ${payload.slot}`,
        `Project Details: ${payload.details || "—"}`,
        `Photo Reference: ${payload.photoNote || "—"}`,
      ];
  return lines.join("\n");
}

async function sendViaResend(apiKey: string, to: string, payload: Record<string, string>) {
  const isRoi = payload.formType === "roi";
  const subject = isRoi
    ? `[Riverlight] New Investment ROI Appointment — ${payload.name}`
    : `[Riverlight] New Free Estimate Request — ${payload.name}`;

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: process.env.RESEND_FROM || "Riverlight Website <onboarding@resend.dev>",
      to: [to],
      reply_to: payload.email,
      subject,
      text: formatSummary(payload),
    }),
  });
  if (!res.ok) {
    const errText = await res.text().catch(() => "");
    throw new Error(`Resend responded ${res.status}: ${errText}`);
  }
}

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

  const notifyEmail = process.env.NOTIFY_EMAIL || DEFAULT_NOTIFY_EMAIL;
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
      notifyEmail,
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
      notifyEmail,
      timestamp: new Date().toISOString(),
    };
  }

  const sheetUrl = process.env.GOOGLE_SHEET_URL;
  const resendKey = process.env.RESEND_API_KEY;

  if (!sheetUrl && !resendKey) {
    console.info(`[booking] Demo mode (target email: ${notifyEmail}). Received:`, payload);
    return NextResponse.json({ ok: true, demo: true, formType, notifyEmail });
  }

  try {
    const tasks: Promise<unknown>[] = [];

    if (sheetUrl) {
      tasks.push(
        fetch(sheetUrl, {
          method: "POST",
          headers: { "Content-Type": "text/plain;charset=utf-8" },
          body: JSON.stringify(payload),
          redirect: "follow",
          cache: "no-store",
        }).then((res) => {
          if (!res.ok) throw new Error(`Sheet responded ${res.status}`);
        })
      );
    }

    if (resendKey) {
      tasks.push(sendViaResend(resendKey, notifyEmail, payload));
    }

    await Promise.all(tasks);
    return NextResponse.json({ ok: true, formType, notifyEmail });
  } catch (err) {
    console.error("[booking] Submission failed:", err);
    return NextResponse.json({ ok: false, error: "Could not save booking" }, { status: 502 });
  }
}
