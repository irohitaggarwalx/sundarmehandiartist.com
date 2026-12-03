import React from "react";
import { STYLE_CATEGORIES } from "@/app/data";

export default function StylesSection() {
  return (
    <section className="content" id="styles">
      <div className="section-head reveal">
        <div className="kicker">03 — Choose your artistry</div>
        <h2>
          Styles for every <em>occasion.</em>
        </h2>
        <p>
          From traditional full-hand work to modern, delicate accents —
          discover the style that feels like you.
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
