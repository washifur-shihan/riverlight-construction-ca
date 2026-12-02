"use client";

import { useEffect, useState, type FormEvent } from "react";
import { CONTACT, SERVICE_OPTIONS, SLOTS } from "@/lib/site";
import Icon from "./Icon";
import Reveal from "./Reveal";

type Status = { type: "idle" | "sending" | "ok" | "err"; text: string };

const pad = (n: number) => String(n).padStart(2, "0");

export default function Booking() {
  const [minDate, setMinDate] = useState("");
  const [invalid, setInvalid] = useState<Set<string>>(new Set());
  const [status, setStatus] = useState<Status>({ type: "idle", text: "" });

  // Earliest bookable date = tomorrow (computed on the client to avoid hydration mismatch)
  useEffect(() => {
    const t = new Date(Date.now() + 86400000);
    setMinDate(`${t.getFullYear()}-${pad(t.getMonth() + 1)}-${pad(t.getDate())}`);
  }, []);

  const clear = (name: string) =>
    setInvalid((prev) => {
      if (!prev.has(name)) return prev;
      const next = new Set(prev);
      next.delete(name);
      return next;
    });

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = new FormData(form);
    const get = (k: string) => String(fd.get(k) ?? "").trim();

    if (get("website")) return; // honeypot caught a bot

    const data = {
      name: get("name"),
      phone: get("phone"),
      email: get("email"),
      service: get("service"),
      date: get("date"),
      slot: get("slot"),
      details: get("details"),
    };

    const bad = new Set<string>();
    (["name", "phone", "service", "date", "slot"] as const).forEach((k) => {
      if (!data[k]) bad.add(k);
    });
    if (!/^\S+@\S+\.\S+$/.test(data.email)) bad.add("email");
    setInvalid(bad);

    if (bad.size) {
      setStatus({ type: "err", text: "Please complete all required fields and choose a time slot." });
      return;
    }

    setStatus({ type: "sending", text: "" });
    try {
      const res = await fetch("/api/booking", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok || !json.ok) throw new Error(json.error || "Request failed");

      const nice = new Date(`${data.date}T00:00:00`).toLocaleDateString("en-CA", {
        weekday: "long",
        month: "long",
        day: "numeric",
      });
      setStatus({
        type: "ok",
        text: `Thank you, ${data.name.split(" ")[0]}! Your estimate request for ${nice} (${data.slot}) has been received. We will confirm shortly.`,
      });
      form.reset();
    } catch {
      setStatus({ type: "err", text: "Something went wrong. Please try again or call us directly." });
    }
  }

  const cls = (name: string) => (invalid.has(name) ? "invalid" : undefined);
  const sending = status.type === "sending";

  return (
    <section className="section booking" id="book">
      <div className="container booking-inner">
        <Reveal className="booking-info">
          <span className="eyebrow light">Free Estimate</span>
          <h2>Book your free estimate</h2>
          <p>Pick a date and a time window that works for you. We will confirm your appointment shortly after.</p>
          <ul className="contact-list">
            <li><Icon name="phone" /><span><b>Phone</b>{CONTACT.phone}</span></li>
            <li><Icon name="mail" /><span><b>Email</b>{CONTACT.email}</span></li>
            <li><Icon name="pin" /><span><b>Location</b>{CONTACT.location}</span></li>
          </ul>
        </Reveal>

        <Reveal className="form-wrap">
          <form className="form" onSubmit={onSubmit} noValidate>
            <h3>Schedule your visit</h3>

            <div className="row two">
              <label className="field">
                <span>Full name *</span>
                <input type="text" name="name" autoComplete="name" placeholder="John Smith" className={cls("name")} onChange={() => clear("name")} />
              </label>
              <label className="field">
                <span>Phone *</span>
                <input type="tel" name="phone" autoComplete="tel" placeholder="(306) 000-0000" className={cls("phone")} onChange={() => clear("phone")} />
              </label>
            </div>

            <div className="row two">
              <label className="field">
                <span>Email *</span>
                <input type="email" name="email" autoComplete="email" placeholder="you@example.com" className={cls("email")} onChange={() => clear("email")} />
              </label>
              <label className="field">
                <span>Service *</span>
                <select name="service" defaultValue="" className={cls("service")} onChange={() => clear("service")}>
                  <option value="">Select a service</option>
                  {SERVICE_OPTIONS.map((s) => (
                    <option key={s}>{s}</option>
                  ))}
                </select>
              </label>
            </div>

            <div className="row two">
              <label className="field">
                <span>Preferred date *</span>
                <input type="date" name="date" min={minDate} className={cls("date")} onChange={() => clear("date")} />
              </label>
              <div className="field">
                <span>Time slot *</span>
                <div className="slots" role="radiogroup" aria-label="Time slot">
                  {SLOTS.map((s) => (
                    <label className="slot" key={s.value}>
                      <input type="radio" name="slot" value={s.value} onChange={() => clear("slot")} />
                      <span>{s.label}<small>{s.tag}</small></span>
                    </label>
                  ))}
                </div>
              </div>
            </div>

            <label className="field">
              <span>Project details</span>
              <textarea name="details" rows={4} placeholder="Tell us about your project..." />
            </label>

            <input type="text" name="website" className="hp" tabIndex={-1} autoComplete="off" aria-hidden="true" />

            <button type="submit" className="btn btn-gold btn-block" disabled={sending}>
              {sending ? "Sending…" : "Book My Free Estimate"}
            </button>
            <p className={`form-msg ${status.type === "ok" ? "ok" : status.type === "err" ? "err" : ""}`} role="status" aria-live="polite">
              {status.text}
            </p>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
