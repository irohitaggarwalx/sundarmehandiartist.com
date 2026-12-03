import React from "react";
import { IconArrowUpRight, IconAsterisk } from "./Icons";

export default function StorySection() {
  return (
    <section className="content story" id="story">
      <div className="story-visual reveal">
        <div className="story-image" />
        <div className="story-seal" aria-label="Made with love">
          <span>
            Made
            <br />
            with love
          </span>
          <IconAsterisk size={14} />
        </div>
      </div>

      <div className="story-copy reveal">
        <div className="kicker">01 — The artist&apos;s signature</div>
        <h2>
          Every line
          <br />
          holds a <em>memory.</em>
        </h2>
        <p>
          Mehndi is more than a beautiful pattern. It is celebration,
          heritage, and a little piece of art you carry with you. Explore a
          collection of traditional and modern styles, each chosen to make
          your special moments feel unforgettable.
        </p>
        <p>
          From full bridal coverage to a delicate everyday motif, the design
          begins with your story.
        </p>
        <a className="btn" href="#booking">
          Create your moment <IconArrowUpRight size={13} />
        </a>
      </div>
    </section>
  );
}
