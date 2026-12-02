"use client";

import Image from "next/image";
import { useState } from "react";
import { CATEGORY_LABEL, PROJECTS, type Category } from "@/lib/site";
import Reveal from "./Reveal";

const FILTERS: { key: "all" | Category; label: string }[] = [
  { key: "all", label: "All" },
  { key: "custom", label: "Custom Homes" },
  { key: "reno", label: "Renovations" },
  { key: "multi", label: "Multi-Family" },
];

export default function Projects() {
  const [filter, setFilter] = useState<"all" | Category>("all");
  const visible = PROJECTS.filter((p) => filter === "all" || p.cat === filter);

  return (
    <section className="section" id="projects">
      <div className="container">
        <Reveal className="section-head center">
          <span className="eyebrow">Our Work</span>
          <h2>Featured projects</h2>
        </Reveal>

        <Reveal className="filters">
          {FILTERS.map((f) => (
            <button
              key={f.key}
              type="button"
              className={`chip${filter === f.key ? " active" : ""}`}
              onClick={() => setFilter(f.key)}
            >
              {f.label}
            </button>
          ))}
        </Reveal>

        <div className="projects">
          {visible.map((p) => (
            <figure className="project" key={p.title}>
              <Image src={`/assets/images/${p.img}.jpg`} alt={p.title} fill sizes="(max-width: 640px) 92vw, (max-width: 1020px) 46vw, 390px" />
              <figcaption>
                <span>{CATEGORY_LABEL[p.cat]}</span>
                <h3>{p.title}</h3>
                <small>Saskatoon, SK</small>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
