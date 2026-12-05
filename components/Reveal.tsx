"use client";

import { useEffect, useRef, useState, type CSSProperties, type ElementType, type ReactNode } from "react";

type Props = { children: ReactNode; className?: string; as?: ElementType; style?: CSSProperties };

/** Fades/slides content in once it scrolls into view. */
export default function Reveal({ children, className = "", as: Tag = "div", style }: Props) {
  const ref = useRef<HTMLElement>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(true);
          io.disconnect();
        }
      },
      { threshold: 0.05, rootMargin: "0px 0px -20px 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <Tag ref={ref} style={style} className={`reveal${shown ? " in" : ""} ${className}`.trim()}>
      {children}
    </Tag>
  );
}
