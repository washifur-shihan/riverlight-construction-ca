import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import { CONTACT } from "@/lib/site";

export const metadata: Metadata = {
  title: "Fire, Flood & Structural Repair in Saskatoon | Riverlight Development",
  description:
    "Fire and flood damage repair, structural repair, excavation, new entrances and unfinished project takeovers in Saskatoon. We make it safe and finish it right.",
};

const HANDLE = [
  { img: "restoration-work", title: "Fire damage repair", text: "Clean-out, rebuild and finishing, back to better than before." },
  { img: "reno-suite", title: "Flood & water damage", text: "Dry-out coordination, mould-safe rebuilds and protection for next time." },
  { img: "project-4", title: "Structural repair", text: "Foundations, beams and load-bearing walls, engineered and permitted." },
  { img: "about", title: "Excavation & foundations", text: "Digging, underpinning, waterproofing and new foundations." },
  { img: "project-1", title: "New entrances & openings", text: "Side entrances, egress windows and new doorways, cut and finished cleanly." },
  { img: "restoration-work", title: "Unfinished project takeover", text: "Stalled builds and half-done renovations, assessed and completed." },
];

const TAKEOVER = [
  { num: "01", title: "Assess", text: "We inspect, document the damage and tell you honestly what it will take." },
  { num: "02", title: "Make it safe", text: "We stabilize the structure and stop further damage." },
  { num: "03", title: "Plan & permit", text: "Engineering, permits and a written scope and schedule." },
  { num: "04", title: "Rebuild", text: "One team rebuilds and finishes, working alongside your insurance adjuster if needed." },
  { num: "05", title: "Hand over", text: "A final walkthrough so you can move back in with confidence." },
];

export default function RestorationPage() {
  return (
    <>
      <Header />
      <main id="top">
        <PageHero
          eyebrow="Restoration & Complex Projects"
          title={<>Damaged, stalled or complicated? <em>We&apos;ll take it from here.</em></>}
          subtitle="Fire, flood, a failing structure or a contractor who walked away: we step in, make it safe and finish it right."
          image="/assets/images/restoration-work.jpg"
          actions={[
            { label: "Get an Assessment", href: "/book" },
            { label: `Call ${CONTACT.nas.phone}`, href: `tel:${CONTACT.nas.tel}`, variant: "outline" },
          ]}
        />

        {/* 2. WHAT WE HANDLE */}
        <section className="section">
          <div className="container">
            <Reveal className="section-head center">
              <span className="eyebrow">What We Handle</span>
              <h2>No job is too messy</h2>
            </Reveal>
            <div className="grid-3">
              {HANDLE.map((h) => (
                <Reveal as="article" className="service-card" key={h.title}>
                  <div className="service-img">
                    <Image src={`/assets/images/${h.img}.jpg`} alt={h.title} fill sizes="(max-width: 640px) 92vw, 380px" />
                  </div>
                  <div className="service-body">
                    <h3>{h.title}</h3>
                    <p style={{ marginBottom: 0 }}>{h.text}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* 3. HOW WE TAKE OVER */}
        <section className="section section-dark">
          <div className="container">
            <Reveal className="section-head center">
              <span className="eyebrow light">How We Take Over</span>
              <h2>A clear plan replaces the chaos</h2>
            </Reveal>
            <ol className="steps five">
              {TAKEOVER.map((s) => (
                <Reveal as="li" key={s.num}>
                  <span className="num">{s.num}</span>
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                </Reveal>
              ))}
            </ol>
            <div className="center-cta">
              <Link href="/book" className="btn btn-gold">Get an Assessment</Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
