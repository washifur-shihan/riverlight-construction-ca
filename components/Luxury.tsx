import Image from "next/image";
import Icon from "./Icon";
import Reveal from "./Reveal";

const POINTS = [
  "Custom floor plans and architectural design coordination",
  "Premium materials, fixtures and fine finish carpentry",
  "Energy-efficient building for Saskatchewan winters",
  "One dedicated project manager from start to handover",
];

export default function Luxury() {
  return (
    <section className="section section-alt" id="luxury">
      <div className="container split">
        <Reveal className="split-media">
          <div className="img-wrap">
            <Image src="/assets/images/project-1.jpg" alt="Modern luxury custom home exterior at dusk" fill sizes="(max-width: 1020px) 92vw, 560px" />
          </div>
          <div className="media-badge"><b>Custom</b> built to your vision</div>
        </Reveal>
        <Reveal className="split-copy">
          <span className="eyebrow">Luxury &amp; Custom Homes</span>
          <h2>A home that is designed once, and built exactly right</h2>
          <p>
            Your custom home should feel unmistakably yours. We guide you through design, materials
            and construction with premium finishes, precise craftsmanship and complete transparency.
          </p>
          <ul className="checks">
            {POINTS.map((p) => (
              <li key={p}><Icon name="check" />{p}</li>
            ))}
          </ul>
          <a href="#book" className="btn btn-navy">Discuss Your Custom Home</a>
        </Reveal>
      </div>
    </section>
  );
}
