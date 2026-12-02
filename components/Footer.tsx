import Image from "next/image";
import { CONTACT } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div className="f-brand">
          <a href="#top" className="brand">
            <Image src="/assets/logo/riverlight-mark-light.svg" alt="" width={58} height={38} className="brand-mark" unoptimized />
            <span className="brand-text light">
              <strong>RIVERLIGHT</strong>
              <small>DEVELOPMENT</small>
            </span>
          </a>
          <p>Luxury custom homes and value-adding renovations, proudly built in Saskatoon, Saskatchewan.</p>
        </div>
        <div>
          <h4>Explore</h4>
          <a href="#services">Services</a>
          <a href="#luxury">Luxury Homes</a>
          <a href="#renovations">Renovations</a>
          <a href="#projects">Projects</a>
        </div>
        <div>
          <h4>Contact</h4>
          <span>{CONTACT.phone}</span>
          <span>{CONTACT.email}</span>
          <span>Saskatoon, SK, Canada</span>
        </div>
      </div>
      <div className="container footer-bar">
        <span>© {new Date().getFullYear()} Riverlight Development. All rights reserved.</span>
        <a href="#book">Book a free estimate</a>
      </div>
    </footer>
  );
}
