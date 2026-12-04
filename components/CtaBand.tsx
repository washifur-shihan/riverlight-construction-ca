import Image from "next/image";
import Link from "next/link";

type Action = { label: string; href: string; variant?: "gold" | "outline" };

type Props = {
  eyebrow: string;
  title: string;
  text: string;
  image: string;
  actions: Action[];
  finePrint?: string;
};

export default function CtaBand({ eyebrow, title, text, image, actions, finePrint }: Props) {
  return (
    <section className="cta-band">
      <Image src={image} alt="" fill sizes="100vw" className="hero-bg" />
      <div className="container cta-band-inner">
        <span className="eyebrow light">{eyebrow}</span>
        <h2>{title}</h2>
        <p>{text}</p>
        <div className="hero-actions center-actions">
          {actions.map((a) =>
            a.href.startsWith("tel:") ? (
              <a key={a.label} href={a.href} className={`btn ${a.variant === "outline" ? "btn-outline" : "btn-gold"}`}>
                {a.label}
              </a>
            ) : (
              <Link key={a.label} href={a.href} className={`btn ${a.variant === "outline" ? "btn-outline" : "btn-gold"}`}>
                {a.label}
              </Link>
            )
          )}
        </div>
        {finePrint && <p className="fine-print">{finePrint}</p>}
      </div>
    </section>
  );
}
