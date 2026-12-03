"use client";

import React, { useState } from "react";
import { SITE_CONFIG } from "@/app/data";
import { IconArrowUpRight } from "./Icons";

export default function BookingSection() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    date: "",
    occasion: "",
    style: "Not sure yet — show me options",
    details: "",
  });

  const handleBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const phone = SITE_CONFIG.whatsapp;

    const messageLines = [
      "🌸 *New Mehndi Booking Enquiry*",
      "",
      `👤 *Name:* ${formData.name.trim()}`,
      formData.phone.trim() ? `📞 *Contact:* ${formData.phone.trim()}` : "",
      `📅 *Event Date:* ${formData.date}`,
      `✨ *Occasion:* ${formData.occasion}`,
      `🎨 *Preferred Style:* ${formData.style}`,
      formData.details.trim() ? `📝 *Details / Venue:* ${formData.details.trim()}` : "",
      "",
      "Please let me know availability and pricing. Thank you!",
    ].filter(Boolean);

    const msg = messageLines.join("\n");
    const url = `https://wa.me/${phone}?text=${encodeURIComponent(msg)}`;
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <section className="content booking" id="booking">
      <div className="booking-copy reveal">
        <div className="kicker">05 — Begin your booking</div>
        <h2>
          Your date.
          <br />
          Your <em>design.</em>
        </h2>
        <p>
          Tell us about your occasion, date and preferred mehndi style. Your
          enquiry will open in WhatsApp with the details ready to send.
        </p>
        <p>
          For an accurate quote, include your event location and the number of
          people who need mehndi.
        </p>

        <div className="contact-pills">
          <a
            href={`https://wa.me/${SITE_CONFIG.whatsapp}`}
            id="waLink"
            rel="noopener noreferrer"
            target="_blank"
          >
            WHATSAPP <IconArrowUpRight size={11} />
          </a>
          <a
            href={SITE_CONFIG.instagram}
            id="igLink"
            rel="noopener noreferrer"
            target="_blank"
          >
            INSTAGRAM <IconArrowUpRight size={11} />
          </a>
        </div>
      </div>

      <div className="booking-card reveal">
        <form id="bookingForm" onSubmit={handleBookingSubmit}>
          <label htmlFor="name">Your name *</label>
          <input
            id="name"
            autoComplete="name"
            autoCapitalize="words"
            placeholder="Enter your full name"
            required
            value={formData.name}
            onChange={(e) =>
              setFormData({ ...formData, name: e.target.value })
            }
          />

          <label htmlFor="phone">Your contact number</label>
          <input
            id="phone"
            autoComplete="tel"
            inputMode="tel"
            placeholder="Your WhatsApp number"
            type="tel"
            value={formData.phone}
            onChange={(e) =>
              setFormData({ ...formData, phone: e.target.value })
            }
          />

          <label htmlFor="date">Event date *</label>
          <input
            id="date"
            required
            type="date"
            value={formData.date}
            onChange={(e) =>
              setFormData({ ...formData, date: e.target.value })
            }
          />

          <label htmlFor="occasion">Occasion *</label>
          <select
            id="occasion"
            required
            value={formData.occasion}
            onChange={(e) =>
              setFormData({ ...formData, occasion: e.target.value })
            }
          >
            <option value="">Choose occasion</option>
            <option>Bridal / Wedding</option>
            <option>Engagement</option>
            <option>Mehndi Function</option>
            <option>Party / Festival</option>
            <option>Guest / Group Mehndi</option>
            <option>Other</option>
          </select>

          <label htmlFor="style">Preferred style</label>
          <select
            id="style"
            value={formData.style}
            onChange={(e) =>
              setFormData({ ...formData, style: e.target.value })
            }
          >
            <option>Not sure yet — show me options</option>
            <option>Bridal</option>
            <option>Arabic</option>
            <option>Minimal</option>
            <option>Rajasthani</option>
            <option>Floral / Mandala</option>
            <option>Back hand / Feet</option>
          </select>

          <label htmlFor="details">Event details</label>
          <textarea
            id="details"
            placeholder="Event city, venue, number of people, inspiration..."
            value={formData.details}
            onChange={(e) =>
              setFormData({ ...formData, details: e.target.value })
            }
          />

          <button className="btn" type="submit">
            Send booking enquiry <IconArrowUpRight size={13} />
          </button>

          <div className="form-note">
            * Required fields. WhatsApp booking needs the artist&apos;s real
            phone number to be configured in the website settings.
          </div>
        </form>
      </div>
    </section>
  );
}
