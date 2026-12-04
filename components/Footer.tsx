import Image from "next/image";
import Link from "next/link";
import { CONTACT, NAV_LINKS } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div className="f-brand">
          <Link href="/" className="brand">
            <Image src="/assets/logo/riverlight-mark-light.svg" alt="" width={58} height={38} className="brand-mark" unoptimized />
            <span className="brand-text light">
              <strong>RIVERLIGHT</strong>
              <small>DEVELOPMENT</small>
            </span>
          </Link>
          <p>Luxury homes. Smart renovations. Lasting value.</p>
        </div>

        <div>
          <h4>Explore</h4>
          {NAV_LINKS.map((l) => (
            <Link key={l.href} href={l.href}>
              {l.label}
            </Link>
          ))}
        </div>

        <div>
          <h4>Contact</h4>
          <a href={`tel:${CONTACT.nas.tel}`}>{CONTACT.nas.name}: {CONTACT.nas.phone}</a>
          <a href={`tel:${CONTACT.abrar.tel}`}>{CONTACT.abrar.name}: {CONTACT.abrar.phone}</a>
          <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
          <span>{CONTACT.address}, Saskatoon</span>
        </div>
      </div>

      <div className="container footer-bar">
        <span>© {new Date().getFullYear()} Riverlight Development. All rights reserved.</span>
        <div className="footer-links">
          <Link href="/book">Book a free estimate</Link>
          <span>·</span>
          <Link href="/book?type=roi">Investment ROI appointment</Link>
        </div>
      </div>
    </footer>
  );
}
