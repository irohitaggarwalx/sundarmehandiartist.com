import React from "react";
import { IconArrowUpRight } from "./Icons";

export default function AboutArtist() {
  return (
    <section className="artist-section" id="about-artist">
      <div className="artist-portrait reveal">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          alt="Mehndi artistry detail representing the artist’s work"
          loading="lazy"
          src="/images/mehndi/mehndi-5.webp"
        />
      </div>

      <div className="artist-copy reveal">
        <div className="kicker">Meet the hands behind the art</div>
        <h2>
          Sundar <em>Mehandi Artist.</em>
        </h2>
        <p>
          For Sundar Mehandi Artist, mehndi is more than decoration — it is a
          way to celebrate stories, traditions and the moments that bring
          families together.
        </p>
        <p>
          Every design is created with patience and a personal touch, blending
          timeless Indian patterns with the details that make each occasion
          unique. From intimate celebrations to beautiful bridal moments, the
          goal is always to make you feel special.
        </p>
        <div className="artist-signature">With love, Sundar</div>
        <a className="btn" href="#booking">
          Book your appointment <IconArrowUpRight size={13} />
        </a>
      </div>
    </section>
  );
}
