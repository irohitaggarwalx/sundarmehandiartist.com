import React from "react";

export default function NailspotWhy() {
  const reasons = [
    {
      num: "01",
      title: "Personalized designs",
      desc: "Every design reflects your personality and individual style.",
    },
    {
      num: "02",
      title: "Premium products",
      desc: "Carefully selected products for beautiful finishes and quality results.",
    },
    {
      num: "03",
      title: "Hygiene first",
      desc: "A clean, comfortable, and professional nail care environment.",
    },
    {
      num: "04",
      title: "Dedicated appointments",
      desc: "Your appointment deserves our complete attention.",
    },
    {
      num: "05",
      title: "Creative expertise",
      desc: "From minimalist designs to intricate nail art, creativity has no limits.",
    },
    {
      num: "06",
      title: "Best quality, best prices",
      desc: "Premium beauty experiences with value that makes you smile.",
    },
  ];

  return (
    <section id="why">
      <div className="pin" id="pin">
        <h2 className="h2" data-split>
          Not just nails. An experience.
        </h2>
        <ol className="track" id="track">
          {reasons.map((r) => (
            <li key={r.num}>
              <b>{r.num}</b>
              <div>
                <h3>{r.title}</h3>
                <p>{r.desc}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
