import React from "react";
import { SALON, TestimonialItem } from "./data";
import { IconStar } from "@/components/Icons";

export default function NailspotReviews() {
  const reviews: TestimonialItem[] = SALON.testimonials?.length
    ? SALON.testimonials
    : [
        {
          name: "Pooja S.",
          text: "Pinku created the most stunning bridal nail set for my wedding! The French ombre with pearl detailing stayed flawless throughout all ceremonies.",
          stars: 5,
        },
        {
          name: "Ritu M.",
          text: "Such hygienic and gentle nail care. The gel extensions are so lightweight yet strong. Easily the best nail artist in Sri Ganganagar!",
          stars: 5,
        },
        {
          name: "Ananya K.",
          text: "Obsessed with my chrome finish nails. The attention to detail and color matching is unmatched. Highly recommend NailSpot!",
          stars: 5,
        },
      ];

  return (
    <section id="reviews">
      <div className="head">
        <h2 className="h2" data-split>
          Beauty that speaks for itself.
        </h2>
      </div>

      <div
        id="carousel"
        tabIndex={0}
        aria-label="Customer reviews"
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
          gap: "24px",
          marginTop: "32px",
        }}
      >
        {reviews.map((r, i) => (
          <article
            key={i}
            className="review-card"
            style={{
              padding: "28px",
              background: "var(--card)",
              borderRadius: "var(--radius-md)",
              border: "1px solid var(--border)",
            }}
          >
            <div
              className="stars"
              style={{
                color: "var(--brand)",
                display: "inline-flex",
                gap: "4px",
                marginBottom: "12px",
              }}
            >
              {Array.from({ length: 5 }).map((_, sIdx) => (
                <IconStar
                  key={sIdx}
                  size={16}
                  filled={sIdx < r.stars}
                />
              ))}
            </div>
            <p
              style={{
                fontStyle: "italic",
                lineHeight: "1.7",
                color: "var(--text-soft)",
              }}
            >
              “{r.text}”
            </p>
            <strong
              style={{
                display: "block",
                marginTop: "16px",
                color: "var(--text)",
                fontSize: "14px",
              }}
            >
              — {r.name}
            </strong>
          </article>
        ))}
      </div>
    </section>
  );
}
