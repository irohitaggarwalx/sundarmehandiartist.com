import React from "react";
import { IconAsterisk } from "./Icons";

const BASE_ITEMS = [
  "BRIDAL STORIES",
  "ARABIC FLOW",
  "RAJASTHANI HERITAGE",
  "MINIMAL BEAUTY",
];

// Repeat base items 4 times to ensure a single group is wider than any desktop/ultra-wide screen (~4000px)
const ITEMS = [
  ...BASE_ITEMS,
  ...BASE_ITEMS,
  ...BASE_ITEMS,
  ...BASE_ITEMS,
];

export default function Marquee() {
  return (
    <div className="marquee">
      <div className="marquee-track">
        {/* Primary Set */}
        <div className="marquee-group">
          {ITEMS.map((item, idx) => (
            <span key={idx} className="marquee-item">
              <IconAsterisk size={15} /> {item}
            </span>
          ))}
        </div>

        {/* Duplicate Set for Seamless Loop */}
        <div className="marquee-group" aria-hidden="true">
          {ITEMS.map((item, idx) => (
            <span key={`dup-${idx}`} className="marquee-item">
              <IconAsterisk size={15} /> {item}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
