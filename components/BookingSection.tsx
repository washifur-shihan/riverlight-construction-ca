"use client";

import { useEffect, useState, type FormEvent } from "react";
import {
  CONTACT,
  ESTIMATE_SERVICES,
  ROI_BUDGET_RANGES,
  ROI_GOALS,
  ROI_PROPERTY_TYPES,
  SLOTS,
} from "@/lib/site";
import Icon from "./Icon";
import Reveal from "./Reveal";

export type BookingFormType = "estimate" | "roi";

type Status = { type: "idle" | "sending" | "ok" | "err"; text: string };

const pad = (n: number) => String(n).padStart(2, "0");

export default function BookingSection({
  initialTab = "estimate",
  showMap = false,
}: {
  initialTab?: BookingFormType;
  showMap?: boolean;
}) {
  const [tab, setTab] = useState<BookingFormType>(initialTab);
  const [minDate, setMinDate] = useState("");
  const [invalid, setInvalid] = useState<Set<string>>(new Set());
  const [photoName, setPhotoName] = useState("");
  const [status, setStatus] = useState<Status>({ type: "idle", text: "" });

  useEffect(() => {
    setTab(initialTab);
  }, [initialTab]);

  useEffect(() => {
    if (typeof window !== "undefined") {
      const params = new URLSearchParams(window.location.search);
      if (params.get("type") === "roi") setTab("roi");
    }
    const t = new Date(Date.now() + 86400000);
    setMinDate(`${t.getFullYear()}-${pad(t.getMonth() + 1)}-${pad(t.getDate())}`);
  }, []);

  const switchTab = (next: BookingFormType) => {
    setTab(next);
    setInvalid(new Set());
    setStatus({ type: "idle", text: "" });
  };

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

    if (get("website")) return;

    const common = {
      formType: tab,
      name: get("name"),
      phone: get("phone"),
      email: get("email"),
      date: get("date"),
      slot: get("slot"),
      details: get("details"),
    };

    const payload =
      tab === "estimate"
        ? { ...common, service: get("service"), photoNote: photoName }
        : {
            ...common,
            propertyType: get("propertyType"),
            budgetRange: get("budgetRange"),
            investmentGoal: get("investmentGoal"),
          };

    const bad = new Set<string>();
    (["name", "phone", "date", "slot"] as const).forEach((k) => {
      if (!common[k]) bad.add(k);
    });
    if (!/^\S+@\S+\.\S+$/.test(common.email)) bad.add("email");

    if (tab === "estimate") {
      if (!get("service")) bad.add("service");
    } else {
      if (!get("propertyType")) bad.add("propertyType");
      if (!get("budgetRange")) bad.add("budgetRange");
      if (!get("investmentGoal")) bad.add("investmentGoal");
    }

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
        body: JSON.stringify(payload),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok || !json.ok) throw new Error(json.error || "Request failed");

      const nice = new Date(`${common.date}T00:00:00`).toLocaleDateString("en-CA", {
        weekday: "long",
        month: "long",
        day: "numeric",
      });

      setStatus({
        type: "ok",
        text:
          tab === "estimate"
            ? `Thank you, ${common.name.split(" ")[0]}! Your free estimate request for ${nice} (${common.slot}) has been received. We will confirm shortly.`
            : `Thank you, ${common.name.split(" ")[0]}! Your Investment ROI appointment for ${nice} (${common.slot}) has been requested. Our investment team will follow up shortly.`,
      });
      form.reset();
      setPhotoName("");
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
          <span className="eyebrow light">
            {tab === "estimate" ? "Free Estimate" : "Investment Advisory"}
          </span>
          <h2>
            {tab === "estimate"
              ? "Book your free estimate"
              : "Book an investment ROI appointment"}
          </h2>
          <p>
            {tab === "estimate"
              ? "Pick a date and a time window that works for you. We will confirm your appointment shortly."
              : "Meet with our team to review active builds, projected budgets, rental cash flow, and expected ROI timelines."}
          </p>

          <ul className="contact-list">
            <li>
              <Icon name="phone" />
              <span>
                <b>Call or Text</b>
                {CONTACT.nas.name}: {CONTACT.nas.phone} · {CONTACT.abrar.name}: {CONTACT.abrar.phone}
              </span>
            </li>
            <li>
              <Icon name="mail" />
              <span>
                <b>Email</b>
                {CONTACT.email}
              </span>
            </li>
            <li>
              <Icon name="pin" />
              <span>
                <b>Visit Us</b>
                {CONTACT.address}, {CONTACT.city}
              </span>
            </li>
          </ul>

          {showMap && (
            <div className="map-card">
              <iframe
                title="Riverlight Development Location Map"
                src="https://www.google.com/maps?q=1633+Idylwyld+Dr+N,+Saskatoon,+SK&output=embed"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          )}
        </Reveal>

        <Reveal className="form-wrap">
          <div className="form">
            <div className="form-tabs" role="tablist" aria-label="Appointment type">
              <button
                type="button"
                role="tab"
                aria-selected={tab === "estimate"}
                className={`form-tab${tab === "estimate" ? " active" : ""}`}
                onClick={() => switchTab("estimate")}
              >
                Free Estimate
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={tab === "roi"}
                className={`form-tab${tab === "roi" ? " active" : ""}`}
                onClick={() => switchTab("roi")}
              >
                Investment ROI Appointment
              </button>
            </div>

            <h3>
              {tab === "estimate"
                ? "Schedule your free estimate"
                : "Schedule your ROI consultation"}
            </h3>

            <form key={tab} onSubmit={onSubmit} noValidate>
              <div className="row two">
                <label className="field">
                  <span>Full name *</span>
                  <input type="text" name="name" autoComplete="name" placeholder="John Smith" className={cls("name")} onChange={() => clear("name")} />
                </label>
                <label className="field">
                  <span>Phone *</span>
                  <input type="tel" name="phone" autoComplete="tel" placeholder="306-000-0000" className={cls("phone")} onChange={() => clear("phone")} />
                </label>
              </div>

              {tab === "estimate" ? (
                <div className="row two">
                  <label className="field">
                    <span>Email *</span>
                    <input type="email" name="email" autoComplete="email" placeholder="you@example.com" className={cls("email")} onChange={() => clear("email")} />
                  </label>
                  <label className="field">
                    <span>Service *</span>
                    <select name="service" defaultValue="" className={cls("service")} onChange={() => clear("service")}>
                      <option value="">Select a service</option>
                      {ESTIMATE_SERVICES.map((s) => (
                        <option key={s}>{s}</option>
                      ))}
                    </select>
                  </label>
                </div>
              ) : (
                <>
                  <div className="row two">
                    <label className="field">
                      <span>Email *</span>
                      <input type="email" name="email" autoComplete="email" placeholder="investor@example.com" className={cls("email")} onChange={() => clear("email")} />
                    </label>
                    <label className="field">
                      <span>Property Type *</span>
                      <select name="propertyType" defaultValue="" className={cls("propertyType")} onChange={() => clear("propertyType")}>
                        <option value="">Select property type</option>
                        {ROI_PROPERTY_TYPES.map((s) => (
                          <option key={s}>{s}</option>
                        ))}
                      </select>
                    </label>
                  </div>

                  <div className="row two">
                    <label className="field">
                      <span>Capital / Budget Range *</span>
                      <select name="budgetRange" defaultValue="" className={cls("budgetRange")} onChange={() => clear("budgetRange")}>
                        <option value="">Select budget range</option>
                        {ROI_BUDGET_RANGES.map((s) => (
                          <option key={s}>{s}</option>
                        ))}
                      </select>
                    </label>
                    <label className="field">
                      <span>Primary Investment Goal *</span>
                      <select name="investmentGoal" defaultValue="" className={cls("investmentGoal")} onChange={() => clear("investmentGoal")}>
                        <option value="">Select primary goal</option>
                        {ROI_GOALS.map((s) => (
                          <option key={s}>{s}</option>
                        ))}
                      </select>
                    </label>
                  </div>
                </>
              )}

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
                <span>
                  {tab === "estimate" ? "Project details" : "Investment timeline & return notes"}
                </span>
                <textarea
                  name="details"
                  rows={3}
                  placeholder={
                    tab === "estimate"
                      ? "Tell us about your project, scope, or timeline..."
                      : "Share your target timeline, preferred neighbourhoods, or questions..."
                  }
                />
              </label>

              {tab === "estimate" && (
                <label className="field">
                  <span>Optional project photo reference</span>
                  <div className="file-box">
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) => setPhotoName(e.target.files?.[0]?.name || "")}
                    />
                    <span>{photoName ? `Attached: ${photoName}` : "Attach site or inspiration photo (optional)"}</span>
                  </div>
                </label>
              )}

              <input type="text" name="website" className="hp" tabIndex={-1} autoComplete="off" aria-hidden="true" />

              <button type="submit" className="btn btn-gold btn-block" disabled={sending}>
                {sending
                  ? "Sending…"
                  : tab === "estimate"
                    ? "Book My Free Estimate"
                    : "Book ROI Appointment"}
              </button>

              {tab === "roi" && (
                <p className="roi-disclaimer">
                  Projected returns discussed during appointments are estimates, not guarantees.
                </p>
              )}

              <p className={`form-msg ${status.type === "ok" ? "ok" : status.type === "err" ? "err" : ""}`} role="status" aria-live="polite">
                {status.text}
              </p>
            </form>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
