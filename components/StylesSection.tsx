
import React from "react";
import { STYLE_CATEGORIES } from "@/app/data";

export default function StylesSection() {
  return (
    <section className="content" id="styles">
      <div className="section-head reveal">
        <div className="kicker">03 — Choose your artistry</div>
        <h2>
          Mehndi styles for every <em>occasion.</em>
        </h2>
        <p>
          Explore beautiful bridal, Arabic, minimal and traditional
          Rajasthani mehndi designs by Sundar Mehandi Artist in
          Sri Ganganagar. From intricate full-hand patterns to
          delicate modern accents, find the perfect style for
          weddings, engagements and special celebrations.
        </p>
      </div>

      <div className="category-strip">
        {STYLE_CATEGORIES.map((cat, i) => (
          <article key={i} className="category reveal">
            <span>{cat.tag}</span>
            <h3>{cat.title}</h3>
            <p>{cat.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
