"use client";

import React, { useEffect } from "react";
import { IconArrowUp } from "./Icons";

export default function Footer() {
  useEffect(() => {
    const yearEl = document.getElementById("year");
    if (yearEl) {
      yearEl.textContent = String(new Date().getFullYear());
    }
  }, []);

  return (
    <footer>
      <div>
        <a className="logo" href="#home">
          SUNDAR MEHANDI ARTIST<small>THE LIVING ART EXPERIENCE</small>
        </a>
        <p className="footer-note">
          Creating beautiful stories, one design at a time.
          <br />© <span id="year" /> Mehndi Studio. All rights reserved.
        </p>
      </div>

      <div className="footer-links">
        <a href="#designs">Gallery</a>
        <a href="#styles">Styles</a>
        <a href="#booking">Bookings</a>
        <a href="#home" style={{ display: "inline-flex", alignItems: "center", gap: "4px" }}>
          Back to top <IconArrowUp size={11} />
        </a>
      </div>
    </footer>
  );
}
