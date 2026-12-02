import Image from "next/image";
import Reveal from "./Reveal";

const VALUES = [
  { title: "Quality", text: "Craftsmanship in every detail" },
  { title: "Honesty", text: "Transparent pricing and updates" },
  { title: "Reliability", text: "On time and on budget" },
];

export default function About() {
  return (
    <section className="section section-alt" id="about">
      <div className="container split">
        <Reveal className="split-copy">
          <span className="eyebrow">About Riverlight</span>
          <h2>A local builder you can trust</h2>
          <p>
            Riverlight Development is a Saskatoon-based construction company focused on lasting
            quality for homeowners, investors and families. We believe in clear communication, tidy
            job sites and finishing every project the way we would want our own home finished.
          </p>
          <ul className="values">
            {VALUES.map((v) => (
              <li key={v.title}><b>{v.title}</b><span>{v.text}</span></li>
            ))}
          </ul>
        </Reveal>
        <Reveal className="split-media">
          <div className="img-wrap">
            <Image src="/assets/images/about.jpg" alt="Riverlight site team reviewing plans" fill sizes="(max-width: 1020px) 92vw, 560px" />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
