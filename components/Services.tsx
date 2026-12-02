import Icon, { type IconName } from "./Icon";
import Reveal from "./Reveal";

const SERVICES: { icon: IconName; title: string; text: string; href: string; cta: string }[] = [
  { icon: "home", title: "Luxury & Custom Homes", text: "Architect-level custom builds, designed around your lifestyle, lot and budget.", href: "#luxury", cta: "Learn more" },
  { icon: "tools", title: "Renovation & Remodeling", text: "Kitchens, bathrooms, basements and additions that raise value and comfort.", href: "#renovations", cta: "Learn more" },
  { icon: "building", title: "Rental & Multi-Family", text: "Legal suites and multi-unit builds designed to generate dependable rental income.", href: "#renovations", cta: "Learn more" },
  { icon: "clip", title: "Project Management", text: "Permits, trades, scheduling and quality control handled by one accountable team.", href: "#book", cta: "Get started" },
];

export default function Services() {
  return (
    <section className="section" id="services">
      <div className="container">
        <Reveal className="section-head center">
          <span className="eyebrow">What We Do</span>
          <h2>Built around how you want to live and invest</h2>
        </Reveal>
        <div className="grid-4">
          {SERVICES.map((s) => (
            <Reveal as="article" className="card" key={s.title}>
              <div className="card-icon"><Icon name={s.icon} /></div>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
              <a href={s.href} className="link">{s.cta} <Icon name="arrow" /></a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
