"use client";

import Image from "next/image";
import { useState } from "react";
import { CATEGORY_LABEL, PROJECTS, type ProjectCategory } from "@/lib/site";
import Reveal from "./Reveal";

const FILTERS: { key: "all" | ProjectCategory; label: string }[] = [
  { key: "all", label: "All" },
  { key: "custom", label: "Custom Homes" },
  { key: "reno", label: "Renovations" },
  { key: "investment", label: "Investment" },
  { key: "restoration", label: "Restoration" },
];

type Props = {
  limit?: number;
  eyebrow?: string;
  heading?: string;
  id?: string;
};

export default function ProjectGallery({
  limit,
  eyebrow = "Our Work",
  heading = "Featured projects",
  id = "projects",
}: Props) {
  const [filter, setFilter] = useState<"all" | ProjectCategory>("all");
  const filtered = PROJECTS.filter((p) => filter === "all" || p.cat === filter);
  const visible = limit ? filtered.slice(0, limit) : filtered;

  return (
    <section className="section" id={id}>
      <div className="container">
        <Reveal className="section-head center">
          <span className="eyebrow">{eyebrow}</span>
          <h2>{heading}</h2>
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
              <Image
                src={`/assets/images/${p.img}.jpg`}
                alt={p.title}
                fill
                sizes="(max-width: 640px) 92vw, (max-width: 1020px) 46vw, 390px"
              />
              <figcaption>
                <span>{CATEGORY_LABEL[p.cat]}</span>
                <h3>{p.title}</h3>
                <small>{p.location}</small>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
