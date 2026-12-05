"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { NAV_LINKS } from "@/lib/site";
import Icon from "./Icon";

export default function Header() {
  const pathname = usePathname();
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
        <Link href="/" className="brand" aria-label="Riverlight Development home" onClick={close}>
          <Image src="/assets/logo/riverlight-mark-light.svg" alt="" width={58} height={38} className="brand-mark mark-light" unoptimized priority />
          <Image src="/assets/logo/riverlight-mark.svg" alt="" width={58} height={38} className="brand-mark mark-dark" unoptimized priority />
          <span className="brand-text">
            <strong>RIVERLIGHT</strong>
            <small>DEVELOPMENT</small>
          </span>
        </Link>

        <nav className={`nav${open ? " open" : ""}`} aria-label="Main">
          <Link
            href="/"
            aria-label="Home"
            title="Home"
            className={`nav-home${pathname === "/" ? " active" : ""}`}
            onClick={close}
          >
            <Icon name="home" />
          </Link>
          {NAV_LINKS.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className={pathname === l.href ? "active" : undefined}
              onClick={close}
            >
              {l.label}
            </Link>
          ))}
          <Link href="/book" className="btn btn-gold nav-cta" onClick={close}>
            Book Free Estimate
          </Link>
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
