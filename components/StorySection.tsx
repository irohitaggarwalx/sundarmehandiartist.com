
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
          Bridal mehndi
          <br />
          holds a <em>memory.</em>
        </h2>

        <p>
          At Sundar Mehandi Artist in Sri Ganganagar, mehndi is more
          than a beautiful pattern. It is celebration, heritage, and
          a little piece of art you carry with you. Discover traditional
          Rajasthani, Arabic and modern mehndi designs crafted for
          weddings and special occasions.
        </p>

        <p>
          From intricate bridal mehndi covering hands and feet to
          delicate everyday designs, every creation begins with
          your story.
        </p>

        <a className="btn" href="#booking">
          Create your moment <IconArrowUpRight size={13} />
        </a>
      </div>
    </section>
  );
}
