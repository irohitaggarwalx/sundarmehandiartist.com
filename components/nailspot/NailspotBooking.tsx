"use client";

import React, { useState } from "react";
import { SALON, ServiceItem } from "./data";

export default function NailspotBooking({
  initialService = "",
  initialShade = "",
}: {
  initialService?: string;
  initialShade?: string;
}) {
  const services: ServiceItem[] = SALON.services || [];
  const slots: string[] = SALON.booking?.slots || [
    "10:00",
    "11:00",
    "12:00",
    "13:00",
    "15:00",
    "16:00",
    "17:00",
    "18:00",
  ];

  const [formData, setFormData] = useState({
    name: "",
    mobile: "",
    service: initialService,
    date: "",
    slot: slots[0] || "",
    note: initialShade ? `Selected Polish Shade: ${initialShade}` : "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const phone = SALON.whatsapp;
    const messageLines = [
      "💅 *New Appointment Request — NailSpot by Pinku*",
      "",
      `• *Name:* ${formData.name.trim()}`,
      `• *Mobile:* ${formData.mobile.trim()}`,
      `• *Service:* ${formData.service}`,
      `• *Date:* ${formData.date}`,
      formData.slot ? `• *Time Slot:* ${formData.slot}` : "",
      formData.note.trim() ? `• *Note:* ${formData.note.trim()}` : "",
      "",
      "Please confirm appointment availability. Thank you!",
    ].filter(Boolean);

    const msg = messageLines.join("\n");
    window.open(
      `https://wa.me/${phone}?text=${encodeURIComponent(msg)}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  return (
    <section id="book">
      <div className="intro">
        <h2 className="h2" data-split>
          Your next nail moment starts here.
        </h2>
        <p id="bookIntro">
          Pick your service, date and preferred time slot. Your enquiry will
          open in WhatsApp ready to send to Pinku.
        </p>
      </div>

      <form id="form" onSubmit={handleSubmit} noValidate={false}>
        <div className="f">
          <label htmlFor="name">Your name</label>
          <input
            id="name"
            name="name"
            autoComplete="name"
            maxLength={80}
            required
            placeholder="Full Name"
            value={formData.name}
            onChange={(e) =>
              setFormData({ ...formData, name: e.target.value })
            }
          />
        </div>

        <div className="f">
          <label htmlFor="mobile">Mobile number</label>
          <input
            id="mobile"
            name="mobile"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            maxLength={20}
            required
            placeholder="WhatsApp number"
            value={formData.mobile}
            onChange={(e) =>
              setFormData({ ...formData, mobile: e.target.value })
            }
          />
        </div>

        <div className="f full">
          <label htmlFor="service">Service</label>
          <select
            id="service"
            name="service"
            required
            value={formData.service}
            onChange={(e) =>
              setFormData({ ...formData, service: e.target.value })
            }
          >
            <option value="">Choose a service</option>
            {services.map((s, idx) => (
              <option key={idx} value={s.name}>
                {s.name} {s.price ? `(${s.price})` : ""}
              </option>
            ))}
          </select>
        </div>

        <div className="f full">
          <label htmlFor="date">Preferred date</label>
          <input
            id="date"
            name="date"
            type="date"
            required
            value={formData.date}
            onChange={(e) =>
              setFormData({ ...formData, date: e.target.value })
            }
          />
        </div>

        <fieldset className="full">
          <legend>Preferred time</legend>
          <div id="slots" style={{ display: "flex", flexWrap: "wrap", gap: "8px", marginTop: "8px" }}>
            {slots.map((s) => (
              <button
                key={s}
                type="button"
                className={`btn ${formData.slot === s ? "active" : ""}`}
                style={{
                  minWidth: "75px",
                  padding: "8px 14px",
                  fontSize: "13px",
                  border: formData.slot === s ? "2px solid var(--brand)" : "1px solid var(--border)",
                  background: formData.slot === s ? "var(--brand-light)" : "var(--card)",
                  color: formData.slot === s ? "var(--brand-deep)" : "var(--text)",
                }}
                onClick={() => setFormData({ ...formData, slot: s })}
              >
                {s}
              </button>
            ))}
          </div>
        </fieldset>

        <div className="f full">
          <label htmlFor="note">Design idea or message (optional)</label>
          <textarea
            id="note"
            name="note"
            maxLength={500}
            placeholder="Bridal details, reference ideas, shade preferences..."
            value={formData.note}
            onChange={(e) =>
              setFormData({ ...formData, note: e.target.value })
            }
          />
        </div>

        <button className="btn full" id="submit" type="submit">
          Book my appointment
        </button>
      </form>
    </section>
  );
}
