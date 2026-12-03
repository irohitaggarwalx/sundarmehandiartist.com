
"use client";

import React, { useState, useEffect } from "react";
import { GALLERY_DESIGNS } from "@/app/data";
import { IconArrowUpRight } from "./Icons";

interface DesignGalleryProps {
  onSelectImage: (item: { src: string; alt: string }) => void;
}

const INITIAL_VISIBLE_COUNT = 7;
const PAGE_SIZE = 8;

export default function DesignGallery({ onSelectImage }: DesignGalleryProps) {
  const [activeFilter, setActiveFilter] = useState("all");
  const [visibleCount, setVisibleCount] = useState(INITIAL_VISIBLE_COUNT);

  const filterButtons = [
    { key: "all", label: "All designs" },
    { key: "bridal", label: "Bridal" },
    { key: "arabic", label: "Arabic" },
    { key: "minimal", label: "Minimal" },
    { key: "rajasthani", label: "Rajasthani" },
    { key: "floral", label: "Floral" },
    { key: "mandala", label: "Mandala" },
    { key: "backhand", label: "Back hand" },
  ];

  const handleFilterClick = (key: string) => {
    setActiveFilter(key);
    setVisibleCount(INITIAL_VISIBLE_COUNT);
  };

  const handleCardMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (typeof window !== "undefined" && window.innerWidth > 900) {
      const rect = e.currentTarget.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      e.currentTarget.style.transform = `perspective(900px) rotateY(${x * 9}deg) rotateX(${-y * 9}deg) translateY(-5px)`;
    }
  };

  const handleCardMouseLeave = (e: React.MouseEvent<HTMLElement>) => {
    e.currentTarget.style.transform = "";
  };

  const filteredDesigns = GALLERY_DESIGNS.filter(
    (item) => activeFilter === "all" || item.kind === activeFilter
  );
  const visibleDesigns = filteredDesigns.slice(0, visibleCount);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("show");
            observer.unobserve(e.target);
          }
        });
      },
      { threshold: 0.1 }
    );

    const cards = document.querySelectorAll("#gallery .reveal:not(.show)");
    cards.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, [visibleCount, activeFilter]);

  return (
    <section className="content gallery-section" id="designs">
      <div className="gallery-top">
        <div className="section-head">
          <div className="kicker">02 — The design archive</div>
          <h2>
            Explore mehndi <em>designs.</em>
          </h2>
          <p>
            Explore bridal, Arabic, Rajasthani, floral and minimalist
            mehndi designs by Sundar Mehandi Artist in Sri Ganganagar.
            Find inspiration for weddings, engagements and special occasions.
          </p>
        </div>

        <div className="filters" id="filters">
          {filterButtons.map((btn) => (
            <button
              key={btn.key}
              className={`filter ${activeFilter === btn.key ? "active" : ""}`}
              onClick={() => handleFilterClick(btn.key)}
            >
              {btn.label}
            </button>
          ))}
        </div>
      </div>

      <div className="gallery" id="gallery">
        {visibleDesigns.map((item) => (
          <article
            key={item.id}
            className="design-card reveal"
            data-kind={item.kind}
            onClick={() =>
              onSelectImage({ src: item.src, alt: item.alt })
            }
            onMouseMove={handleCardMouseMove}
            onMouseLeave={handleCardMouseLeave}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={item.src} alt={item.alt} />
            <button aria-label="View design" className="view-design">
              <IconArrowUpRight size={14} />
            </button>
            <div className="design-info">
              <small>{item.category}</small>
              <h3>{item.title}</h3>
            </div>
          </article>
        ))}

        <article
          className="design-card design-card-help reveal"
          onMouseMove={handleCardMouseMove}
          onMouseLeave={handleCardMouseLeave}
          onClick={() => {
            const el = document.getElementById("contact");
            if (el) el.scrollIntoView({ behavior: "smooth" });
          }}
        >
          <div className="help-card-inner">
            <span className="help-badge">Custom Request</span>
            <h3>Not sure what to pick?</h3>
            <p>
              Describe the look you want or share your reference designs, and
              we will help you choose.
            </p>
            <a
              className="btn help-btn"
              href="#contact"
              onClick={(e) => {
                e.stopPropagation();
              }}
            >
              Contact us <IconArrowUpRight size={12} />
            </a>
          </div>
        </article>
      </div>

      {filteredDesigns.length > visibleCount && (
        <div style={{ display: "flex", justifyContent: "center", marginTop: "44px" }}>
          <button
            type="button"
            className="btn"
            onClick={() => setVisibleCount((prev) => prev + PAGE_SIZE)}
          >
            View more
          </button>
        </div>
      )}
    </section>
  );
}
