import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Icon, { type IconName } from "@/components/Icon";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";

export const metadata: Metadata = {
  title: "Legal Basement Suites, Airbnb Suites & Renovations in Saskatoon | Riverlight",
  description:
    "Legal basement suites, Airbnb suites, kitchens and bathrooms in Saskatoon. Smart renovations that add space, value and rental income. Free estimates.",
};

const SUITES = [
  {
    img: "reno-suite",
    title: "Legal basement suites",
    text: "Permitted, code-compliant and rent-ready, with a separate entrance, full kitchen and full bathroom.",
  },
  {
    img: "project-3",
    title: "Secondary suites",
    text: "A second legal unit for tenants, or for family who want to live close by.",
  },
  {
    img: "reno-bath-new",
    title: "Airbnb-ready suites",
    text: "Hotel-style finishes and durable materials that earn five-star reviews. We will flag the local short-term rental rules.",
  },
];

const PAYOFF: { icon: IconName; title: string; text: string }[] = [
  { icon: "trend", title: "Increase property value", text: "Upgrades buyers and appraisers notice." },
  { icon: "wallet", title: "Generate rental income", text: "A legal suite that pays you every month." },
  { icon: "sparkle", title: "Modern comfort & style", text: "A home you are proud to come back to." },
  { icon: "shield", title: "Built right the first time", text: "Permitted, inspected work with no shortcuts." },
];

export default function RenovationsPage() {
  return (
    <>
      <Header />
      <main id="top">
        <PageHero
          eyebrow="Renovation & Remodeling"
          title={<>Love your space again, <em>or make it pay you.</em></>}
          subtitle="Not happy with your space? We redesign it to work harder, with smart plans that keep costs down and push value up."
          image="/assets/images/reno-suite.jpg"
          actions={[
            { label: "Get a Free Renovation Estimate", href: "/book" },
            { label: "See Renovations", href: "/projects", variant: "outline" },
          ]}
        />

        {/* 2. SUITES THAT EARN */}
        <section className="section">
          <div className="container">
            <Reveal className="section-head center">
              <span className="eyebrow">Income Suites</span>
              <h2>Turn unused space into monthly income</h2>
            </Reveal>

            <div className="grid-3">
              {SUITES.map((s) => (
                <Reveal as="article" className="service-card" key={s.title}>
                  <div className="service-img">
                    <Image src={`/assets/images/${s.img}.jpg`} alt={s.title} fill sizes="(max-width: 640px) 92vw, 380px" />
                  </div>
                  <div className="service-body">
                    <h3>{s.title}</h3>
                    <p style={{ marginBottom: 0 }}>{s.text}</p>
                  </div>
                </Reveal>
              ))}
            </div>

            <Reveal className="incentive-banner">
              <div>
                <span className="eyebrow">Saskatchewan Secondary Suite Incentive</span>
                <h3>Get up to $35,000 back (35% of eligible costs)</h3>
                <p>
                  Available on a new legal suite at your primary residence. Eligible costs must be
                  incurred by March 31, 2027. Program rules apply.
                </p>
              </div>
              <Link href="/book" className="btn btn-gold">Check Suite Eligibility</Link>
            </Reveal>
          </div>
        </section>

        {/* 3. KITCHENS & BATHROOMS */}
        <section className="section section-alt">
          <div className="container">
            <div className="split" style={{ marginBottom: 40 }}>
              <Reveal className="split-media">
                <div className="img-wrap">
                  <Image src="/assets/images/project-3.jpg" alt="Renovated kitchen with island and pendant lights" fill sizes="(max-width: 1020px) 92vw, 560px" />
                </div>
              </Reveal>
              <Reveal className="split-copy">
                <span className="eyebrow">Kitchens &amp; Bathrooms</span>
                <h2>The rooms that sell the house</h2>
                <p>Kitchens and bathrooms do the most for everyday comfort and resale value. We design them to look stunning and to hold up to real life.</p>
                <ul className="checks">
                  <li><Icon name="check" />Kitchen layouts that cook, gather and store better</li>
                  <li><Icon name="check" />Spa-style bathrooms: walk-in showers, freestanding tubs, heated floors</li>
                  <li><Icon name="check" />Durable, easy-care materials that still look premium</li>
                </ul>
              </Reveal>
            </div>

            <div className="grid-3">
              {[
                { img: "reno-bath-new", label: "Spa Bathroom & Freestanding Tub" },
                { img: "project-3", label: "Custom Kitchen Island & Millwork" },
                { img: "reno-outdoor", label: "Covered Outdoor Deck & Living" },
              ].map((item) => (
                <Reveal as="figure" className="project" key={item.label}>
                  <Image src={`/assets/images/${item.img}.jpg`} alt={item.label} fill sizes="(max-width: 640px) 92vw, 380px" />
                  <figcaption>
                    <span>Renovation Detail</span>
                    <h3 style={{ fontSize: "1.2rem" }}>{item.label}</h3>
                  </figcaption>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* 4. SPACE MAXIMIZATION */}
        <section className="section">
          <div className="container split">
            <Reveal className="split-copy">
              <span className="eyebrow">Maximize Your Space</span>
              <h2>More space. Not more spending.</h2>
              <p>Before we suggest an addition, we find the space you already own: dead hallways, under-stair voids, awkward basements and oversized rooms.</p>
              <ul className="checks">
                <li><Icon name="check" />Layout redesign that opens up tight areas</li>
                <li><Icon name="check" />Walls moved or removed safely, with engineering where needed</li>
                <li><Icon name="check" />Built-in storage that makes clutter disappear</li>
                <li><Icon name="check" />Light and finishes that make rooms feel bigger</li>
              </ul>
            </Reveal>
            <Reveal className="split-media">
              <div className="img-wrap">
                <Image src="/assets/images/reno-suite.jpg" alt="Open bright renovated living space" fill sizes="(max-width: 1020px) 92vw, 560px" />
              </div>
            </Reveal>
          </div>
        </section>

        {/* 5. THE PAYOFF */}
        <section className="section section-alt">
          <div className="container">
            <Reveal className="section-head center">
              <span className="eyebrow">The Payoff</span>
              <h2>Renovate smarter. Earn more. Own a more valuable home.</h2>
            </Reveal>
            <div className="grid-4">
              {PAYOFF.map((p) => (
                <Reveal as="article" className="card" key={p.title}>
                  <div className="card-icon"><Icon name={p.icon} /></div>
                  <h3>{p.title}</h3>
                  <p style={{ marginBottom: 0 }}>{p.text}</p>
                </Reveal>
              ))}
            </div>
            <div className="center-cta">
              <Link href="/book" className="btn btn-navy">Get a Free Renovation Estimate</Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
