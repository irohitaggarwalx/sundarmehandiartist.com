"use client";

import React, { useState } from "react";
import { SALON, GalleryItem } from "./data";

export default function NailspotGallery({
  onSelectSet,
}: {
  onSelectSet?: (item: GalleryItem) => void;
}) {
  const [activeCat, setActiveCat] = useState("All");
  const gallery: GalleryItem[] = SALON.gallery || [];

  const categories = [
    "All",
    "Minimal Nails",
    "Luxury Nails",
    "Bridal Collection",
    "Pink & Nude Collection",
    "Chrome & Gloss",
    "Creative Nail Art",
  ];

  const filtered =
    activeCat === "All" ? gallery : gallery.filter((g) => g.cat === activeCat);

  return (
    <section id="gallery">
      <div className="head">
        <h2 className="h2" data-split>
          The art of beautiful nails
        </h2>
        <p className="lead">
          Six collections, from barely-there to full drama. Tap any set to see
          it full screen.
        </p>
      </div>

      <div className="gallery-marquee" aria-label="Nail art marquee gallery">
        <div className="strip-wrap strip-top">
          <div className="strip-track">
            <div className="strip one">
              {gallery.filter((_, i) => i % 2 === 0).map((item, idx) => (
                <button
                  key={idx}
                  type="button"
                  tabIndex={-1}
                  onClick={() => onSelectSet && onSelectSet(item)}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={item.image} alt={item.title} loading="lazy" />
                </button>
              ))}
            </div>
            <div className="strip one-clone" aria-hidden="true">
              {gallery.filter((_, i) => i % 2 === 0).map((item, idx) => (
                <button
                  key={`clone-${idx}`}
                  type="button"
                  tabIndex={-1}
                  onClick={() => onSelectSet && onSelectSet(item)}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={item.image} alt={item.title} loading="lazy" />
                </button>
              ))}
            </div>
          </div>
        </div>
        <div className="strip-wrap strip-bottom">
          <div className="strip-track reverse">
            <div className="strip two">
              {gallery.filter((_, i) => i % 2 !== 0).map((item, idx) => (
                <button
                  key={idx}
                  type="button"
                  tabIndex={-1}
                  onClick={() => onSelectSet && onSelectSet(item)}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={item.image} alt={item.title} loading="lazy" />
                </button>
              ))}
            </div>
            <div className="strip two-clone" aria-hidden="true">
              {gallery.filter((_, i) => i % 2 !== 0).map((item, idx) => (
                <button
                  key={`clone-${idx}`}
                  type="button"
                  tabIndex={-1}
                  onClick={() => onSelectSet && onSelectSet(item)}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={item.image} alt={item.title} loading="lazy" />
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div
        className="filters"
        id="filters"
        role="group"
        aria-label="Filter gallery by collection"
      >
        {categories.map((cat) => (
          <button
            key={cat}
            type="button"
            className={activeCat === cat ? "active" : ""}
            onClick={() => setActiveCat(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="masonry" id="masonry">
        {filtered.map((item, i) => (
          <button
            key={i}
            type="button"
            className="tile"
            aria-label={`View ${item.title}, ${item.cat}`}
            onClick={() => onSelectSet && onSelectSet(item)}
          >
            <span className="photo unveil">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={item.image}
                alt={`${item.title}, ${item.cat}`}
                loading="lazy"
              />
            </span>
            <span className="cap">
              {item.title}
              <small>{item.cat}</small>
            </span>
          </button>
        ))}
      </div>

      <p className="note" id="galNote" />
    </section>
  );
}
