
import React from "react";
import { IconArrowUpRight } from "./Icons";

export default function AboutArtist() {
  return (
    <section className="artist-section" id="about-artist">
      <div className="artist-portrait reveal">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          alt="Mehndi artwork by Sundar Mehandi Artist in Sri Ganganagar"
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
          Based in Sri Ganganagar, Rajasthan, Sundar Mehandi Artist
          creates mehndi designs that celebrate stories, traditions
          and the special moments that bring families together.
          Mehndi is more than decoration — it is an expression of
          culture, creativity and celebration.
        </p>
        <p>
          From intricate bridal and traditional Rajasthani mehndi
          to elegant Arabic, floral and modern designs, every creation
          is approached with patience and a personal touch. Whether
          you are planning a wedding, engagement, festival or family
          celebration, the aim is to make your occasion memorable.
          Studio appointments and home or wedding venue bookings
          are available in Sri Ganganagar and nearby areas.
        </p>
        <div className="artist-signature">With love, Sundar</div>
        <a className="btn" href="#booking">
          Book your appointment <IconArrowUpRight size={13} />
        </a>
      </div>
    </section>
  );
}
