
"use client";

import React, { useEffect, useRef } from "react";
import { IconArrowUpRight, IconArrowDown } from "./Icons";

export default function Hero() {
  const sceneRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const scene = sceneRef.current;
    if (!scene) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    let ticking = false;

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(() => {
          ticking = false;
          const y = window.scrollY;

          // When scrolled past hero, skip updates completely
          if (y > window.innerHeight * 1.15) return;

          if (sceneRef.current) {
            const translateY = Math.min(y * 0.12, 120);
            const rotateY = Math.sin(y / 700) * 4;
            sceneRef.current.style.transform = `translate3d(0, ${translateY}px, 0) rotateY(${rotateY}deg)`;
          }
        });
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="hero" id="home">
      <div className="hero-grid" />

      <div className="hero-scene" id="scene" ref={sceneRef}>
        <div className="scene-floor" />
        <div className="arch" />
        <div className="floating-mandala">
          <span>✺</span>
        </div>
      </div>

      <div className="hero-copy">
        <div className="eyebrow">
          Henna artistry · Crafted with soul
        </div>

        <h1>
          Bridal mehndi
          <br />
          becomes <em>tradition.</em>
        </h1>

        <p>
          Discover beautiful bridal, Arabic and traditional Rajasthani
          mehndi by Sundar Mehandi Artist in Sri Ganganagar.
          Hand-drawn designs crafted for weddings, celebrations
          and unforgettable moments.
        </p>

        <a className="btn" href="#designs">
          Explore the designs <IconArrowUpRight size={13} />
        </a>
      </div>

      <div className="hero-meta">
        BRIDAL · ARABIC · RAJASTHANI · MINIMAL
      </div>

      <div className="scroll-cue">
        <IconArrowDown size={11} style={{ marginRight: "6px" }} />
        Scroll into the art
      </div>
    </header>
  );
}
