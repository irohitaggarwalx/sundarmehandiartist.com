"use client";

import React, { useState } from "react";
import { SHADES } from "./data";
import { NailArtSvg } from "./NailArtSvg";

export default function NailspotHero({
  onSelectShade,
}: {
  onSelectShade: (shade: string) => void;
}) {
  const [selectedShade, setSelectedShade] = useState(SHADES[0][0]);

  const handleShadeClick = (name: string) => {
    setSelectedShade(name);
    onSelectShade(name);
  };

  return (
    <section id="home">
      <div className="stage" id="stage">
        <div className="ghostword" id="ghost" aria-hidden="true">
          the art of nails, the art of you
        </div>

        <div
          className="floater"
          data-depth="1"
          data-art="chrome"
          style={
            {
              "--w": "clamp(34px,4vw,64px)",
              left: "46%",
              top: "16%",
              rotate: "-24deg",
            } as React.CSSProperties
          }
        >
          <NailArtSvg styleName="chrome" />
        </div>

        <div
          className="floater"
          data-depth="2"
          data-art="french"
          style={
            {
              "--w": "clamp(30px,5vw,80px)",
              left: "91%",
              top: "24%",
              rotate: "28deg",
            } as React.CSSProperties
          }
        >
          <NailArtSvg styleName="french" />
        </div>

        <div
          className="floater"
          data-depth="1.4"
          data-art="swirl"
          style={
            {
              "--w": "clamp(26px,3.4vw,54px)",
              left: "51%",
              top: "72%",
              rotate: "36deg",
            } as React.CSSProperties
          }
        >
          <NailArtSvg styleName="swirl" />
        </div>

        <div className="stagebox" id="boxA" />
        <div className="stagebox" id="boxB" />

        <div className="copy" id="heroCopy">
          <h1 aria-label="Your nails. Your statement.">
            <span style={{ "--d": 0 } as React.CSSProperties}>
              <i>Your</i>
            </span>
            <span style={{ "--d": 1 } as React.CSSProperties}>
              <i>Nails.</i>
            </span>
            <span style={{ "--d": 2 } as React.CSSProperties}>
              <i>Your</i>
            </span>
            <span style={{ "--d": 3 } as React.CSSProperties}>
              <i>Statement.</i>
            </span>
          </h1>
          <p>
            Where creativity meets elegance. Experience beautiful nail art,
            exceptional care, and designs that make every moment feel special.
          </p>
          <div className="row">
            <a className="btn" href="#book">
              Book appointment
            </a>
          </div>
        </div>

        <div className="shades" id="shades">
          <h2>Find your shade.</h2>
          <p>
            Tap a colour to select your polish. We will add it to your booking
            note.
          </p>
          <div
            className="swatches"
            id="swatches"
            role="group"
            aria-label="Polish shades"
          >
            {SHADES.map(([name, color]) => (
              <button
                key={name}
                type="button"
                className={selectedShade === name ? "active" : ""}
                style={{ "--c": color } as React.CSSProperties}
                aria-label={name}
                onClick={() => handleShadeClick(name)}
              />
            ))}
          </div>
          <div id="shadeName" aria-live="polite">
            {selectedShade}
          </div>
          <a className="btn" href="#book" id="wear">
            Book with this shade
          </a>
        </div>

        <a className="cue" id="cue" href="#about">
          <i />
          SCROLL TO DISCOVER THE ART
        </a>
      </div>
    </section>
  );
}
