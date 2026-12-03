import React from "react";
import Link from "next/link";

export default function NailspotFinale() {
  return (
    <section id="finale">
      <div id="rain" aria-hidden="true" />
      <h2 data-split>Girls, you deserve that perfect set.</h2>
      <p className="rhyme">
        <span>“Once your nails are done and shining bright,</span>
        <span>You won’t resist coming back for another delight!”</span>
      </p>
      <h3 data-split>Ready to fall in love with your nails?</h3>
      <a className="btn light" href="#book">
        Book your appointment
      </a>
      <br />
      <Link className="logo" href="#home" data-logo>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          className="brand-image"
          src="/images/nailspot/nail-2.png"
          alt="NailSpot by Pinku"
        />
      </Link>
    </section>
  );
}
