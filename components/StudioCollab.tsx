import React from "react";
import { IconArrowUpRight, IconEightSpokedAsterisk } from "./Icons";

export default function StudioCollab() {
  return (
    <section
      className="studio-collab"
      id="studio-collab"
      aria-label="Sundar Mehandi Artist and NailSpot by Pinku collaboration"
    >
      <IconEightSpokedAsterisk
        className="collab-star collab-star-1"
        aria-hidden="true"
      />
      <IconEightSpokedAsterisk
        className="collab-star collab-star-2"
        aria-hidden="true"
      />

      <div className="collab-kicker">
        <span /> A beautiful collaboration <span />
      </div>
      <h2>
        Two artists.
        <br />
        <em>One place.</em>
      </h2>
      <p className="collab-line">
        Two creative worlds, one beautiful destination — from timeless mehndi
        artistry to statement nail designs.
      </p>

      <div className="collab-names">
        <span>Sundar Mehandi Artist</span>
        <b aria-hidden="true">×</b>
        <span>NailSpot by Pinku</span>
      </div>

      <a
        className="collab-button"
        href="/nailspot"
        aria-label="Explore Nail Studio"
      >
        Explore Nail Studio <IconArrowUpRight size={13} />
      </a>
    </section>
  );
}
