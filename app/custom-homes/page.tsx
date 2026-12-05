import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Icon from "@/components/Icon";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";

export const metadata: Metadata = {
  title: "Luxury Custom Home Builder in Saskatoon | Riverlight Development",
  description:
    "Custom and luxury homes designed for your lot and Saskatchewan's climate. Premium finishes, riverside homes and lake cabins. Book a design consultation.",
};

const FINISHES = [
  { img: "project-3", title: "Chef's kitchen", text: "Stone or quartz surfaces, panel-ready appliances, a walk-in pantry." },
  { img: "reno-bath-new", title: "Spa ensuite", text: "Curbless shower, freestanding tub, heated floors." },
  { img: "project-1", title: "Fine millwork", text: "Custom cabinetry, built-ins and feature walls." },
  { img: "hero", title: "Light & smart home", text: "Layered lighting, smart controls and whole-home audio." },
  { img: "reno-outdoor", title: "Indoor-outdoor living", text: "Oversized glass, covered decks and outdoor kitchens." },
  { img: "waterfront-home", title: "All-season comfort", text: "In-floor heating, fresh-air ventilation and a quiet, even warmth all winter." },
];

export default function CustomHomesPage() {
  return (
    <>
      <Header />
      <main id="top">
        <PageHero
          eyebrow="Luxury & Custom Homes"
          title={<>Your home. Designed once, <em>built exactly right.</em></>}
          subtitle="Custom and luxury homes shaped around how you live, the land you build on and the Saskatchewan climate."
          image="/assets/images/project-1.jpg"
          actions={[
            { label: "Book a Design Consultation", href: "/book" },
            { label: "See Custom Homes", href: "/projects", variant: "outline" },
          ]}
        />

        {/* 2. SITE & CLIMATE STUDY */}
        <section className="section">
          <div className="container split">
            <Reveal className="split-media">
              <div className="img-wrap">
                <Image src="/assets/images/about.jpg" alt="Site and climate study on lot" fill sizes="(max-width: 1020px) 92vw, 560px" />
              </div>
            </Reveal>
            <Reveal className="split-copy">
              <span className="eyebrow">Before the first line is drawn</span>
              <h2>Designed for your lot, and for our climate</h2>
              <p>We study your land first: the sun&apos;s path, the wind, drainage, soil and snow. Then we design the home to make the most of all of it.</p>
              <ul className="checks">
                <li><Icon name="check" />Sun and view orientation for natural light and warm winter sun</li>
                <li><Icon name="check" />Wind, snow and drainage planning that protects the home for decades</li>
                <li><Icon name="check" />Soil and foundation design for Saskatchewan clay</li>
                <li><Icon name="check" />High-performance insulation, windows and heating built for −40° winters</li>
              </ul>
            </Reveal>
          </div>
        </section>

        {/* 3. DESIGN OPTIMIZATION */}
        <section className="section section-alt">
          <div className="container split">
            <Reveal className="split-copy">
              <span className="eyebrow">Smarter layouts</span>
              <h2>Every square foot earns its place</h2>
              <p>A great custom home feels bigger than it is, lives easily and costs less to run. We refine the plan until nothing is wasted.</p>
              <ul className="checks">
                <li><Icon name="check" />Open living with clearly defined zones</li>
                <li><Icon name="check" />Storage designed in, not added later</li>
                <li><Icon name="check" />Ready for tomorrow: rough-ins for EV charging, solar and a future legal suite</li>
                <li><Icon name="check" />Energy-efficiency planning before construction begins</li>
              </ul>
            </Reveal>
            <Reveal className="split-media">
              <div className="img-wrap">
                <Image src="/assets/images/project-3.jpg" alt="Open concept custom layout" fill sizes="(max-width: 1020px) 92vw, 560px" />
              </div>
            </Reveal>
          </div>
        </section>

        {/* 4. LUXURY FINISHES */}
        <section className="section">
          <div className="container">
            <Reveal className="section-head center">
              <span className="eyebrow">The Details</span>
              <h2>Finishes you will feel every day</h2>
              <p>Premium materials and fixtures, chosen with you and priced in the open.</p>
            </Reveal>
            <div className="grid-3">
              {FINISHES.map((f) => (
                <Reveal as="article" className="service-card" key={f.title}>
                  <div className="service-img">
                    <Image src={`/assets/images/${f.img}.jpg`} alt={f.title} fill sizes="(max-width: 640px) 92vw, 380px" />
                  </div>
                  <div className="service-body">
                    <h3>{f.title}</h3>
                    <p style={{ marginBottom: 0 }}>{f.text}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* 5. RIVERSIDE & LAKE HOMES */}
        <section className="section section-dark" id="waterfront">
          <div className="container split">
            <Reveal className="split-copy">
              <span className="eyebrow light">Riverside Residences &amp; Lake Cabins</span>
              <h2>Wake up to the water</h2>
              <p style={{ color: "#d3dae6" }}>
                From riverbank homes in Saskatoon to four-season cabins in Saskatchewan&apos;s lake
                country, we design for the view and build for the conditions.
              </p>
              <ul className="checks light-checks">
                <li><Icon name="check" />Walls of glass placed to frame the view</li>
                <li><Icon name="check" />Flood-aware siting and foundations near the water</li>
                <li><Icon name="check" />Low-maintenance, four-season exteriors</li>
                <li><Icon name="check" />Riverbank approvals coordinated for you, including Meewasin Valley Authority review where it applies</li>
                <li><Icon name="check" />Remote-site logistics handled, from materials to trades</li>
              </ul>
              <Link href="/book" className="btn btn-gold">Plan Your Waterfront Home</Link>
            </Reveal>
            <Reveal className="split-media">
              <div className="img-wrap">
                <Image src="/assets/images/waterfront-home.jpg" alt="Riverside modern residence at dusk" fill sizes="(max-width: 1020px) 92vw, 560px" />
              </div>
            </Reveal>
          </div>
        </section>

        {/* 6. WHAT'S INCLUDED */}
        <section className="section section-alt">
          <div className="container">
            <Reveal className="section-head center">
              <span className="eyebrow">What&apos;s Included</span>
              <h2>Every custom home includes</h2>
            </Reveal>
            <Reveal className="included-box">
              <ul className="checks" style={{ marginBottom: 0 }}>
                <li><Icon name="check" />Custom floor plans and architectural design coordination</li>
                <li><Icon name="check" />Premium materials, fixtures and fine finish carpentry</li>
                <li><Icon name="check" />Energy-efficient building for Saskatchewan winters</li>
                <li><Icon name="check" />One dedicated project manager from start to handover</li>
                <li><Icon name="check" />A final walkthrough where every detail is signed off by you</li>
              </ul>
            </Reveal>
          </div>
        </section>

        {/* 7. GALLERY & CALL TO ACTION */}
        <section className="section">
          <div className="container">
            <Reveal className="section-head" style={{ marginBottom: 32 }}>
              <span className="eyebrow">Gallery &amp; Call to Action</span>
              <h2>See it, then start yours.</h2>
            </Reveal>

            <div className="grid-3">
              {[
                { img: "project-1", label: "Custom home: exterior", tag: "Exterior" },
                { img: "project-3", label: "Custom home: kitchen", tag: "Kitchen" },
                { img: "reno-bath-new", label: "Custom home: ensuite detail", tag: "Ensuite" },
              ].map((item) => (
                <Reveal as="figure" className="project" key={item.label}>
                  <Image
                    src={`/assets/images/${item.img}.jpg`}
                    alt={item.label}
                    fill
                    sizes="(max-width: 640px) 92vw, 380px"
                  />
                  <figcaption>
                    <span>{item.tag}</span>
                    <h3 style={{ fontSize: "1.2rem" }}>{item.label}</h3>
                  </figcaption>
                </Reveal>
              ))}
            </div>

            <Reveal className="gallery-cta-copy">
              <h2>Let&apos;s design the home you have been picturing</h2>
              <p>Bring your ideas, your lot or just a feeling. We will take it from there.</p>
              <Link href="/book" className="btn btn-navy">Discuss Your Custom Home</Link>
            </Reveal>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
