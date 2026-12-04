import Image from "next/image";
import Link from "next/link";

type Action = { label: string; href: string; variant?: "gold" | "outline" };

type Props = {
  eyebrow: string;
  title: React.ReactNode;
  subtitle: string;
  image: string;
  actions?: Action[];
};

export default function PageHero({ eyebrow, title, subtitle, image, actions }: Props) {
  return (
    <section className="page-hero">
      <Image src={image} alt="" fill priority sizes="100vw" className="hero-bg" />
      <div className="container page-hero-inner">
        <div className="hero-copy">
          <span className="eyebrow light">{eyebrow}</span>
          <h1>{title}</h1>
          <p>{subtitle}</p>
          {actions && actions.length > 0 && (
            <div className="hero-actions">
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
          )}
        </div>
      </div>
    </section>
  );
}
