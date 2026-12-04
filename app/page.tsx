import Image from "next/image";
import Link from "next/link";
import BookingSection from "@/components/BookingSection";
import CtaBand from "@/components/CtaBand";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Icon, { type IconName } from "@/components/Icon";
import ProjectGallery from "@/components/ProjectGallery";
import Reveal from "@/components/Reveal";
import { CONTACT } from "@/lib/site";

const TRUST: { icon: IconName; title: string; sub: string }[] = [
  { icon: "shield", title: "Licensed & Insured", sub: "Every project fully covered." },
  { icon: "calendar", title: "Free Estimates", sub: "Book online in under a minute." },
  { icon: "clock", title: "On-Time Delivery", sub: "Clear schedules. No surprises." },
  { icon: "pin", title: "Local Saskatoon Team", sub: "Built by your neighbours." },
];

const SERVICES = [
  {
    img: "project-3",
    title: "Custom & Luxury Homes",
    text: "Architect-level homes designed around your lifestyle, your lot and your budget, including riverside homes and lake cabins.",
    href: "/custom-homes",
    cta: "Explore custom homes",
  },
  {
    img: "reno-suite",
    title: "Renovations & Suites",
    text: "Legal basement suites, Airbnb suites, kitchens and bathrooms that add value and monthly income.",
    href: "/renovations",
    cta: "Explore renovations",
  },
  {
    img: "invest-townhouse",
    title: "Investment Properties",
    text: "Townhouses, apartment buildings and hotels: from land to leased, with one partner.",
    href: "/investment",
    cta: "See investor projects",
  },
  {
    img: "restoration-work",
    title: "Restoration & Complex Projects",
    text: "Fire, flood, structural repair, excavation and unfinished builds, taken over and finished right.",
    href: "/restoration",
    cta: "Get an assessment",
  },
  {
    img: "about",
    title: "Project Management",
    text: "Permits, trades, schedules and quality control, handled by one accountable team.",
    href: "/book",
    cta: "Get started",
  },
];

const WHY = [
  { title: "Straight answers", text: "Written, itemized quotes and plain-language updates at every stage." },
  { title: "Built for Saskatchewan", text: "Designed for −40° winters, heavy snow and our clay soils." },
  { title: "Value in every square foot", text: "Every decision is weighed against comfort, resale value or rental income." },
  { title: "One accountable team", text: "One project manager from the first meeting to the keys in your hand." },
];

const STEPS = [
  { num: "01", title: "Free estimate", text: "We visit, listen and walk the site with you." },
  { num: "02", title: "Design & plan", text: "Drawings, permits, budget and schedule, agreed in writing before work starts." },
  { num: "03", title: "Build", text: "Your project manager runs the trades and keeps you updated." },
  { num: "04", title: "Walkthrough & handover", text: "We walk every room with you and fix any detail before we call it done." },
];

const REVIEWS = [
  {
    name: "Saskatoon Homeowner",
    tag: "Custom Home Build",
    quote: "Riverlight kept us informed every week with clear numbers and zero surprises. The finish carpentry and layout exceeded what we pictured.",
  },
  {
    name: "Property Investor",
    tag: "Legal Basement Suite",
    quote: "From permits to the final inspection, everything stayed on schedule. Our secondary suite was rented within days of completion.",
  },
  {
    name: "Local Family",
    tag: "Whole-Home Renovation",
    quote: "Clean job site, honest advice on where to spend and where to save, and a crew we felt comfortable having in our home.",
  },
];

export default function HomePage() {
  return (
    <>
      <Header />
      <main id="top">
        {/* 1. HERO */}
        <section className="hero">
          <Image src="/assets/images/hero.jpg" alt="Modern custom home at dusk" fill priority sizes="100vw" className="hero-bg" />
          <div className="container hero-inner">
            <div className="hero-copy">
              <span className="eyebrow light">Saskatoon · Saskatchewan</span>
              <h1>
                Luxury homes.<br />
                Smart renovations.<br />
                <em>Lasting value.</em>
              </h1>
              <p>
                Custom homes, high-return renovations and income properties, built by a local team
                that gives you straight answers from the first sketch to the final walkthrough.
              </p>
              <div className="hero-actions">
                <Link href="/book" className="btn btn-gold">Book a Free Estimate</Link>
                <Link href="/projects" className="btn btn-outline">View Our Work</Link>
              </div>
            </div>
          </div>

          {/* 2. TRUST BAR */}
          <div className="container hero-trust">
            <ul className="trust">
              {TRUST.map((t) => (
                <li key={t.title}>
                  <Icon name={t.icon} />
                  <span><b>{t.title}</b>{t.sub}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* 3. WHAT WE DO */}
        <section className="section" id="services">
          <div className="container">
            <Reveal className="section-head center">
              <span className="eyebrow">What We Do</span>
              <h2>Built around how you want to live, and how you want to invest</h2>
            </Reveal>

            <div className="grid-services">
              {SERVICES.map((s) => (
                <Reveal as="article" className="service-card" key={s.title}>
                  <div className="service-img">
                    <Image src={`/assets/images/${s.img}.jpg`} alt={s.title} fill sizes="(max-width: 640px) 92vw, 380px" />
                  </div>
                  <div className="service-body">
                    <h3>{s.title}</h3>
                    <p>{s.text}</p>
                    <Link href={s.href} className="link">
                      {s.cta} <Icon name="arrow" />
                    </Link>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* 4. WHY RIVERLIGHT */}
        <section className="section section-alt">
          <div className="container">
            <Reveal className="section-head center">
              <span className="eyebrow">Why Riverlight</span>
              <h2>One team. One plan. No surprises.</h2>
            </Reveal>
            <div className="grid-4">
              {WHY.map((w) => (
                <Reveal as="article" className="card" key={w.title}>
                  <h3>{w.title}</h3>
                  <p style={{ marginBottom: 0 }}>{w.text}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* 5. FEATURED PROJECTS */}
        <ProjectGallery limit={6} />

        {/* 6. HOW IT WORKS */}
        <section className="section section-dark">
          <div className="container">
            <Reveal className="section-head center">
              <span className="eyebrow light">How It Works</span>
              <h2>From first sketch to final walkthrough</h2>
            </Reveal>
            <ol className="steps">
              {STEPS.map((st) => (
                <Reveal as="li" key={st.num}>
                  <span className="num">{st.num}</span>
                  <h3>{st.title}</h3>
                  <p>{st.text}</p>
                </Reveal>
              ))}
            </ol>
          </div>
        </section>

        {/* 7. REVIEWS */}
        <section className="section section-alt">
          <div className="container">
            <Reveal className="section-head center">
              <span className="eyebrow">Reviews</span>
              <h2>What our clients say</h2>
            </Reveal>
            <div className="grid-3">
              {REVIEWS.map((r) => (
                <Reveal as="article" className="review-card" key={r.name}>
                  <div className="stars" aria-label="5 out of 5 stars">★★★★★</div>
                  <p>“{r.quote}”</p>
                  <div className="review-author">
                    <b>{r.name}</b>
                    <span>{r.tag}</span>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* 8. CLOSING CALL TO ACTION */}
        <CtaBand
          eyebrow="Get Started"
          title="Ready to build something that lasts?"
          text="Tell us what you have in mind. We will come to you, walk the site and give you a clear, free estimate."
          image="/assets/images/project-1.jpg"
          actions={[
            { label: "Book a Free Estimate", href: "/book" },
            { label: `Call ${CONTACT.nas.phone}`, href: `tel:${CONTACT.nas.tel}`, variant: "outline" },
          ]}
        />

        {/* DUAL BOOKING FORM */}
        <BookingSection />
      </main>
      <Footer />
    </>
  );
}
