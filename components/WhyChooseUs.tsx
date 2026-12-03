import React from "react";
import { WHY_CHOOSE_ITEMS } from "@/app/data";

export default function WhyChooseUs() {
  return (
    <section className="why-section" id="why-choose-us">
      <div className="why-copy reveal">
        <div className="kicker">The care behind every creation</div>
        <h2>
          Why families <em>choose us.</em>
        </h2>
        <p>
          We never hurry a design. We sit with you, listen to your story and
          draw it with patience, so the colour on your hands matches the
          feeling in your heart.
        </p>
      </div>

      <div className="why-cards">
        {WHY_CHOOSE_ITEMS.map((item, i) => (
          <article key={i} className="why-card reveal">
            <h3>{item.title}</h3>
            <p>{item.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
