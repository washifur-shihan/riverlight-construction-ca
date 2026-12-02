"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

const LINKS = [
  { href: "#services", label: "Services" },
  { href: "#luxury", label: "Luxury Homes" },
  { href: "#renovations", label: "Renovations" },
  { href: "#projects", label: "Projects" },
  { href: "#about", label: "About" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const close = () => setOpen(false);

  return (
    <header className={`header${scrolled ? " scrolled" : ""}${open ? " open" : ""}`}>
      <div className="container header-inner">
        <a href="#top" className="brand" aria-label="Riverlight Development home" onClick={close}>
          <Image src="/assets/logo/riverlight-mark-light.svg" alt="" width={58} height={38} className="brand-mark mark-light" unoptimized priority />
          <Image src="/assets/logo/riverlight-mark.svg" alt="" width={58} height={38} className="brand-mark mark-dark" unoptimized priority />
          <span className="brand-text">
            <strong>RIVERLIGHT</strong>
            <small>DEVELOPMENT</small>
          </span>
        </a>

        <nav className={`nav${open ? " open" : ""}`} aria-label="Main">
          {LINKS.map((l) => (
            <a key={l.href} href={l.href} onClick={close}>
              {l.label}
            </a>
          ))}
          <a href="#book" className="btn btn-gold nav-cta" onClick={close}>
            Book Free Estimate
          </a>
        </nav>

        <button
          className="menu-toggle"
          aria-label="Toggle menu"
          aria-expanded={open}
          onClick={() => setOpen((o) => !o)}
        >
          <span />
          <span />
          <span />
        </button>
      </div>
    </header>
  );
}
