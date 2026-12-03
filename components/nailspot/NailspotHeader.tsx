"use client";

import React, { useState } from "react";
import Link from "next/link";

const MEHNDI_STUDIO_URL = "/";

export default function NailspotHeader() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header>
      <Link className="logo" href="#home" data-logo>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          className="brand-image"
          src="/images/nailspot/nail-1.png"
          alt="NailSpot by Pinku — Nails, Art, You"
        />
      </Link>

      <nav id="nav" aria-label="Main" className={menuOpen ? "open" : ""}>
        <ul>
          <li>
            <a href="#home" onClick={() => setMenuOpen(false)}>
              Home
            </a>
          </li>
          <li>
            <a href="#about" onClick={() => setMenuOpen(false)}>
              About
            </a>
          </li>
          <li>
            <a href="#services" onClick={() => setMenuOpen(false)}>
              Services
            </a>
          </li>
          <li>
            <a href="#gallery" onClick={() => setMenuOpen(false)}>
              Gallery
            </a>
          </li>
          <li>
            <a href="#why" onClick={() => setMenuOpen(false)}>
              Why Us
            </a>
          </li>
          <li>
            <a href="#contact" onClick={() => setMenuOpen(false)}>
              Contact
            </a>
          </li>
          <li>
            <a href={MEHNDI_STUDIO_URL} onClick={() => setMenuOpen(false)}>
              Explore Sundar Mehandi Artist
            </a>
          </li>
        </ul>
      </nav>

      <a className="btn" href="#book">
        Book appointment
      </a>
      <a
        href={MEHNDI_STUDIO_URL}
        className="nailspot-mobile-switch"
        aria-label="Explore Sundar Mehandi Artist"
      >
        <span>Mehndi</span>
        <span aria-hidden="true">↗</span>
      </a>
      <button
        id="menu"
        type="button"
        aria-expanded={menuOpen}
        aria-controls="nav"
        onClick={() => setMenuOpen(!menuOpen)}
      >
        Menu
      </button>
    </header>
  );
}
