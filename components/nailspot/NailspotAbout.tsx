import React from "react";

export default function NailspotAbout() {
  return (
    <section id="about">
      <div>
        <h2 className="h2" data-split>
          Beauty is in the details.
        </h2>
        <p id="story">
          At NailSpot by Pinku, we believe beautiful nails are more than just a
          beauty treatment. They are an expression of personality, confidence,
          and creativity. From timeless elegance to bold contemporary designs,
          we make every appointment a special experience.
        </p>
      </div>

      <div className="collage">
        <div className="photo a unveil" data-par=".05">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/nailspot/about-1.svg"
            alt="Rose and burgundy nail set"
            loading="lazy"
          />
        </div>
        <div className="photo b unveil" data-par="-.09">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/nailspot/IMG_9688.PNG"
            alt="Nail art design"
            loading="lazy"
          />
        </div>
      </div>
    </section>
  );
}
