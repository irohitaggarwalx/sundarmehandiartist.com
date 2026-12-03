
import React from "react";
import { EXPERIENCE_ITEMS } from "@/app/data";

export default function StudioExperience() {
  return (
    <section className="content experience" id="experience">
      <div className="section-head reveal">
        <div className="kicker">04 — The studio experience</div>
        <h2>
          Your moments, <em>our artistry.</em>
        </h2>
        <p>
          Discover personalised mehndi artistry by Sundar Mehandi Artist
          in Sri Ganganagar. From bridal celebrations and wedding events
          to festive gatherings, enjoy thoughtful designs created around
          your style and special moments.
        </p>
      </div>

      <div className="experience-grid">
        {EXPERIENCE_ITEMS.map((exp, i) => (
          <article key={i} className="experience-card reveal">
            <div className="num">{exp.num}</div>
            <h3>{exp.title}</h3>
            <p>{exp.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
