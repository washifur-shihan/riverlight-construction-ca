import Image from "next/image";
import Icon, { type IconName } from "./Icon";

const TRUST: { icon: IconName; title: string; sub: string }[] = [
  { icon: "shield", title: "Licensed & Insured", sub: "Fully covered projects" },
  { icon: "calendar", title: "Free Estimates", sub: "Book online in 1 minute" },
  { icon: "clock", title: "On-Time Delivery", sub: "Clear schedules" },
  { icon: "pin", title: "Local Saskatoon Team", sub: "Built by your neighbours" },
];

export default function Hero() {
  return (
    <section className="hero">
      <Image src="/assets/images/hero.jpg" alt="" fill priority sizes="100vw" className="hero-bg" />
      <div className="container hero-inner">
        <div className="hero-copy">
          <span className="eyebrow light">Saskatoon · Saskatchewan</span>
          <h1>
            Luxury homes.<br />
            Smart renovations.<br />
            <em>Lasting value.</em>
          </h1>
          <p>
            Riverlight Development designs and builds custom homes and high-return renovations, with
            honest communication from the first sketch to the final walkthrough.
          </p>
          <div className="hero-actions">
            <a href="#book" className="btn btn-gold">Book a Free Estimate</a>
            <a href="#projects" className="btn btn-outline">View Our Work</a>
          </div>
        </div>
      </div>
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
  );
}
