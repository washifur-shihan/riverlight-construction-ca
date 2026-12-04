import type { Metadata } from "next";
import Image from "next/image";
import BookingSection from "@/components/BookingSection";
import CtaBand from "@/components/CtaBand";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";

export const metadata: Metadata = {
  title: "Multi-Family & Income Property Development in Saskatoon | Riverlight",
  description:
    "Townhouses, apartment buildings and hotels, from land to leased. One partner to acquire, build, finance, lease and manage your income property.",
};

const PATH = [
  { num: "01", title: "Acquire", text: "We source land, fixer-uppers and income properties, and show you the real numbers." },
  { num: "02", title: "Finance", text: "Our financing partners help structure the strongest deal available for your goals." },
  { num: "03", title: "Build or renovate", text: "Durable, low-maintenance design that attracts good tenants and strong rents." },
  { num: "04", title: "Lease", text: "Marketing, tenant screening and move-in, handled." },
  { num: "05", title: "Manage", text: "Ongoing management so your income stays steady and your property stays in shape." },
];

const PROPERTY_TYPES = [
  { img: "invest-townhouse", title: "Townhouse projects", text: "Family-friendly rentals with strong long-term demand." },
  { img: "project-2", title: "Apartment buildings", text: "Multi-unit buildings designed for efficient operation." },
  { img: "waterfront-home", title: "Hotels & hospitality", text: "Short-stay and hospitality properties, from plan to opening." },
  { img: "project-4", title: "Multiplexes", text: "Duplexes, fourplexes and infill builds that maximize a single lot." },
  { img: "reno-suite", title: "Suite conversions", text: "Add legal suites to properties you already own." },
  { img: "project-3", title: "Value-add renovations", text: "Buy, improve and re-rent for higher income." },
];

const WHY_INVEST = [
  { title: "Numbers first", text: "Every project starts with a clear budget and projected returns." },
  { title: "Local market knowledge", text: "We know Saskatoon's neighbourhoods, rents and demand." },
  { title: "One accountable team", text: "Builder, project manager and leasing under one roof." },
  { title: "Transparent reporting", text: "Regular updates on budget, schedule and occupancy." },
];

export default function InvestmentPage() {
  return (
    <>
      <Header />
      <main id="top">
        <PageHero
          eyebrow="Investment & Multi-Family"
          title={<>Build wealth with property <em>that works for you.</em></>}
          subtitle="One partner from land to leased. We find or build income properties, help you line up financing, and get them rented and managed."
          image="/assets/images/invest-townhouse.jpg"
          actions={[
            { label: "Book ROI Appointment", href: "#book" },
            { label: "See Investor Projects", href: "/projects", variant: "outline" },
          ]}
        />

        {/* 2. ONE-STOP PATH */}
        <section className="section section-dark">
          <div className="container">
            <Reveal className="section-head center">
              <span className="eyebrow light">One Partner, Start to Finish</span>
              <h2>From first deal to monthly rent</h2>
            </Reveal>
            <ol className="steps five">
              {PATH.map((s) => (
                <Reveal as="li" key={s.num}>
                  <span className="num">{s.num}</span>
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                </Reveal>
              ))}
            </ol>
          </div>
        </section>

        {/* 3. WHAT WE BUILD */}
        <section className="section">
          <div className="container">
            <Reveal className="section-head center">
              <span className="eyebrow">What We Build</span>
              <h2>Pick the property type that fits your goals</h2>
            </Reveal>
            <div className="grid-3">
              {PROPERTY_TYPES.map((p) => (
                <Reveal as="article" className="service-card" key={p.title}>
                  <div className="service-img">
                    <Image src={`/assets/images/${p.img}.jpg`} alt={p.title} fill sizes="(max-width: 640px) 92vw, 380px" />
                  </div>
                  <div className="service-body">
                    <h3>{p.title}</h3>
                    <p style={{ marginBottom: 0 }}>{p.text}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* 4. WHY INVEST WITH US */}
        <section className="section section-alt">
          <div className="container">
            <Reveal className="section-head center">
              <span className="eyebrow">Why Invest With Us</span>
              <h2>Disciplined budgets, clear returns</h2>
            </Reveal>
            <div className="grid-4">
              {WHY_INVEST.map((w) => (
                <Reveal as="article" className="card" key={w.title}>
                  <h3>{w.title}</h3>
                  <p style={{ marginBottom: 0 }}>{w.text}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* 5. CTA BAND */}
        <CtaBand
          eyebrow="Current Opportunities"
          title="Ask about our current investor projects"
          text="Reach out to see what we are developing now, with projected costs, timelines and returns."
          image="/assets/images/project-2.jpg"
          actions={[{ label: "Request Project Details", href: "#book" }]}
          finePrint="Projected returns are estimates, not guarantees."
        />

        {/* INVESTMENT ROI APPOINTMENT FORM */}
        <BookingSection initialTab="roi" />
      </main>
      <Footer />
    </>
  );
}
