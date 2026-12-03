import React from "react";
import { MOMENTS_LANE_1, MOMENTS_LANE_2 } from "@/app/data";

export default function MomentsSlider() {
  // Multiply items so one half is ~2,900px+ wide, preventing gaps on any screen
  const lane1Items = [...MOMENTS_LANE_1, ...MOMENTS_LANE_1];
  const lane2Items = [...MOMENTS_LANE_2, ...MOMENTS_LANE_2];

  return (
    <section className="moments-section" id="moments">
      <div className="moments-heading reveal">
        <div className="kicker">A little gallery of joy</div>
        <h2>
          Moments we have <em>been part of.</em>
        </h2>
      </div>

      <div
        aria-label="Animated mehndi memories gallery"
        className="moments-slider"
      >
        {/* Lane 1 - Scrolling Left */}
        <div className="moments-lane moments-lane-1">
          <div className="moments-track">
            {/* Set 1 */}
            <div className="moments-set">
              {lane1Items.map((item, i) => (
                <figure key={`l1-${i}`} className="moment-card">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    alt={item.alt}
                    loading={i < 4 ? "eager" : "lazy"}
                    decoding="async"
                    src={item.src}
                  />
                </figure>
              ))}
            </div>
            {/* Set 2 (Exact Duplicate) */}
            <div className="moments-set" aria-hidden="true">
              {lane1Items.map((item, i) => (
                <figure key={`l1-dup-${i}`} className="moment-card">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    alt={item.alt}
                    loading="lazy"
                    decoding="async"
                    src={item.src}
                  />
                </figure>
              ))}
            </div>
          </div>
        </div>

        {/* Lane 2 - Scrolling Right */}
        <div className="moments-lane moments-lane-2">
          <div className="moments-track">
            {/* Set 1 */}
            <div className="moments-set">
              {lane2Items.map((item, i) => (
                <figure key={`l2-${i}`} className="moment-card">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    alt={item.alt}
                    loading={i < 3 ? "eager" : "lazy"}
                    decoding="async"
                    src={item.src}
                  />
                </figure>
              ))}
            </div>
            {/* Set 2 (Exact Duplicate) */}
            <div className="moments-set" aria-hidden="true">
              {lane2Items.map((item, i) => (
                <figure key={`l2-dup-${i}`} className="moment-card">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    alt={item.alt}
                    loading="lazy"
                    decoding="async"
                    src={item.src}
                  />
                </figure>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
