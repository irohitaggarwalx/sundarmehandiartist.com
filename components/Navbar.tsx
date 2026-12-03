"use client";

import React, { useState, useEffect } from "react";
import { IconArrowUpRight } from "./Icons";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  // Close mobile drawer on desktop resize
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 980 && menuOpen) {
        setMenuOpen(false);
      }
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [menuOpen]);

  // Lock background scroll when mobile drawer is open
  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <nav className="site-nav">
      <a className="logo" href="#home" onClick={() => setMenuOpen(false)}>
        <span className="logo-title">SUNDAR MEHANDI ARTIST</span>
        <small>THE LIVING ART EXPERIENCE</small>
      </a>

      {/* Main navigation links (Drawer on mobile/tablet, inline on desktop) */}
      <div className={`navlinks ${menuOpen ? "open" : ""}`} id="navlinks">
        <a href="#story" onClick={() => setMenuOpen(false)}>
          The Artist
        </a>
        <a href="#designs" onClick={() => setMenuOpen(false)}>
          Design Gallery
        </a>
        <a href="#styles" onClick={() => setMenuOpen(false)}>
          Styles
        </a>
        <a href="#experience" onClick={() => setMenuOpen(false)}>
          Experience
        </a>
        <a href="#moments" onClick={() => setMenuOpen(false)}>
          Moments
        </a>
        <a href="#about-artist" onClick={() => setMenuOpen(false)}>
          About
        </a>
        <a href="#booking" onClick={() => setMenuOpen(false)}>
          Book
        </a>

        {/* Action buttons inside the mobile drawer */}
        <div className="nav-drawer-actions">
          <a
            className="navbook navbook-primary"
            href="#booking"
            onClick={() => setMenuOpen(false)}
          >
            Reserve your date <IconArrowUpRight size={11} />
          </a>
          <a
            className="navbook nav-nailspot"
            href="/nailspot"
            onClick={() => setMenuOpen(false)}
            aria-label="Explore Nail Studio"
          >
            Explore Nail Studio <IconArrowUpRight size={11} />
          </a>
        </div>
      </div>

      {/* Action buttons for desktop header */}
      <div className="nav-actions">
        <a className="navbook" href="#booking">
          Reserve your date <IconArrowUpRight size={11} />
        </a>
        <a
          className="navbook nav-nailspot"
          href="/nailspot"
          aria-label="Explore Nail Studio"
        >
          Explore Nail Studio <IconArrowUpRight size={11} />
        </a>
      </div>

      {/* Mobile-only quick-switch to NailSpot */}
      <a
        href="/nailspot"
        className="mobile-switch-pill"
        aria-label="Explore NailSpot Studio"
      >
        <span>Nails</span>
        <IconArrowUpRight size={10} />
      </a>

      {/* Animated Hamburger toggle button */}
      <button
        aria-label="Toggle navigation"
        aria-expanded={menuOpen}
        className={`menu ${menuOpen ? "active" : ""}`}
        id="menu"
        onClick={() => setMenuOpen(!menuOpen)}
      >
        <span className="menu-bar" />
        <span className="menu-bar" />
        <span className="menu-bar" />
      </button>
    </nav>
  );
}
