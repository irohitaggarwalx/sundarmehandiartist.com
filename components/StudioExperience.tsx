import React from "react";
import { EXPERIENCE_ITEMS } from "@/app/data";

export default function StudioExperience() {
  return (
    <section className="content experience" id="experience">
      <div className="section-head reveal">
        <div className="kicker">04 — The studio experience</div>
        <h2>
          Made around <em>you.</em>
        </h2>
        <p>
          Personalised artistry for the moments you want to remember forever.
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
