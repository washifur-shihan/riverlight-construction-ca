import Image from "next/image";
import Icon, { type IconName } from "./Icon";
import Reveal from "./Reveal";

const BENEFITS: { icon: IconName; title: string; text: string }[] = [
  { icon: "wallet", title: "Generate rental income", text: "Add a legal basement suite or upgrade a unit so your property earns every month." },
  { icon: "trend", title: "Increase property value", text: "Kitchens, bathrooms and outdoor living upgrades are what buyers and appraisers notice most." },
  { icon: "sparkle", title: "Modern comfort and style", text: "Better layouts, natural light and quality finishes that make everyday living easier." },
  { icon: "shield", title: "Built right the first time", text: "Permits, inspections and clean workmanship, so your investment is protected." },
];

export default function Renovations() {
  return (
    <section className="section" id="renovations">
      <div className="container">
        <Reveal className="section-head center">
          <span className="eyebrow">Renovation &amp; Remodeling</span>
          <h2>Renovate smarter. Earn more. Own a more valuable home.</h2>
          <p>A well-planned renovation does more than look beautiful. It turns your property into a stronger investment.</p>
        </Reveal>

        <div className="reno-grid">
          <Reveal className="reno-gallery">
            <div className="g1">
              <Image src="/assets/images/reno-bath.jpg" alt="Renovated bathroom with freestanding tub and brass fixtures" fill sizes="(max-width: 1020px) 46vw, 290px" />
            </div>
            <div className="g2">
              <Image src="/assets/images/reno-vanity.jpg" alt="Renovated bathroom vanity and glass shower" fill sizes="(max-width: 1020px) 46vw, 290px" />
            </div>
            <div className="g3">
              <Image src="/assets/images/reno-deck.jpg" alt="New outdoor deck and entertaining space" fill sizes="(max-width: 1020px) 46vw, 290px" />
            </div>
          </Reveal>

          <div className="reno-benefits">
            {BENEFITS.map((b) => (
              <Reveal as="article" className="benefit" key={b.title}>
                <div className="benefit-icon"><Icon name={b.icon} /></div>
                <div>
                  <h3>{b.title}</h3>
                  <p>{b.text}</p>
                </div>
              </Reveal>
            ))}
            <a href="#book" className="btn btn-gold">Get a Free Renovation Estimate</a>
          </div>
        </div>
      </div>
    </section>
  );
}
