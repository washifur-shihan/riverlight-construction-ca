import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import { CONTACT } from "@/lib/site";

export const metadata: Metadata = {
  title: "About Riverlight Development | Local Saskatoon Builder",
  description:
    "Meet Riverlight Development: a local Saskatoon team building custom homes, renovations and income properties with quality, honesty and reliability.",
};

const VALUES = [
  { title: "Quality", text: "Done right, inspected and built to last." },
  { title: "Honesty", text: "Clear quotes, plain answers, no hidden costs." },
  { title: "Reliability", text: "We show up, keep schedules and finish what we start." },
];

const TEAM = [
  { name: CONTACT.nas.name, role: CONTACT.nas.role, phone: CONTACT.nas.phone, tel: CONTACT.nas.tel },
  { name: CONTACT.abrar.name, role: CONTACT.abrar.role, phone: CONTACT.abrar.phone, tel: CONTACT.abrar.tel },
  { name: "Saskatoon Crew", role: "Lead Carpenters & Project Trades", phone: CONTACT.email, tel: "" },
];

export default function AboutPage() {
  return (
    <>
      <Header />
      <main id="top">
        <PageHero
          eyebrow="About Riverlight"
          title={<>Real people behind <em>every project.</em></>}
          subtitle="A Saskatoon builder focused on careful planning, skilled craftsmanship and honest communication."
          image="/assets/images/about.jpg"
          actions={[{ label: "Book a Free Estimate", href: "/book" }]}
        />

        {/* 1. OUR STORY */}
        <section className="section">
          <div className="container split">
            <Reveal className="split-media">
              <div className="img-wrap">
                <Image src="/assets/images/about.jpg" alt="Riverlight team reviewing plans on site" fill sizes="(max-width: 1020px) 92vw, 560px" />
              </div>
            </Reveal>
            <Reveal className="split-copy">
              <span className="eyebrow">Our Story</span>
              <h2>A local builder you can trust</h2>
              <p>
                Riverlight Development was built on a simple idea: treat every project like it is
                our own home, and every client like a neighbour, because most of them are.
              </p>
              <p>
                From luxury custom homes to legal suites and income properties, we bring careful
                planning, quality craftsmanship and honest communication to every job.
              </p>
              <Link href="/book" className="btn btn-navy">Work With Us</Link>
            </Reveal>
          </div>
        </section>

        {/* 2. OUR VALUES */}
        <section className="section section-alt">
          <div className="container">
            <Reveal className="section-head center">
              <span className="eyebrow">Our Values</span>
              <h2>This is how we work, every single day</h2>
            </Reveal>
            <div className="grid-3">
              {VALUES.map((v) => (
                <Reveal as="article" className="card" key={v.title}>
                  <h3>{v.title}</h3>
                  <p style={{ marginBottom: 0 }}>{v.text}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* 3. MEET THE TEAM */}
        <section className="section">
          <div className="container">
            <Reveal className="section-head center">
              <span className="eyebrow">Meet The Team</span>
              <h2>You know exactly who you are dealing with</h2>
            </Reveal>
            <div className="grid-3">
              {TEAM.map((m) => (
                <Reveal as="article" className="team-card" key={m.name}>
                  <div className="team-avatar">{m.name[0]}</div>
                  <h3>{m.name}</h3>
                  <p>{m.role}</p>
                  {m.tel ? (
                    <a href={`tel:${m.tel}`} className="link">{m.phone}</a>
                  ) : (
                    <a href={`mailto:${CONTACT.email}`} className="link">{m.phone}</a>
                  )}
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
