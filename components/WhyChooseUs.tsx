
import React from "react";
import { WHY_CHOOSE_ITEMS } from "@/app/data";

export default function WhyChooseUs() {
  return (
    <section className="why-section" id="why-choose-us">
      <div className="why-copy reveal">
        <div className="kicker">The care behind every creation</div>
        <h2>
          Why families <em>trust our artistry.</em>
        </h2>
        <p>
          At Sundar Mehandi Artist in Sri Ganganagar, every mehndi design
          begins with your story. From bridal and traditional Rajasthani
          mehndi to Arabic and festive designs, we listen to your ideas
          and create each pattern with patience, care and attention to detail.
          Visit our studio or arrange a home or wedding venue appointment.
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
