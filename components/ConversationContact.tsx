import React from "react";
import { SITE_CONFIG } from "@/app/data";

export default function ConversationContact() {
  return (
    <section
      className="conversation-contact"
      id="contact"
      aria-label="Start a conversation"
    >
      <span id="conversation-contact" style={{ display: "none" }} aria-hidden="true" />
      <div className="conversation-heading">
        <div className="conversation-kicker">
          <span /> Start a conversation
        </div>
        <h2>
          Let&apos;s create
          <br />
          <em>something lovely.</em>
        </h2>
      </div>

      <div className="conversation-details">
        <div className="conversation-row">
          <span>Artist</span>
          <strong>Sundar Mehandi Artist</strong>
        </div>
        <div className="conversation-row">
          <span>WhatsApp & Call</span>
          <a
            href={`https://wa.me/${SITE_CONFIG.whatsapp}`}
            target="_blank"
            rel="noopener noreferrer"
            style={{ color: "var(--gold, #d9b56a)", textDecoration: "none" }}
          >
            <strong>{SITE_CONFIG.phone}</strong>
          </a>
        </div>
        <div className="conversation-row">
          <span>Instagram</span>
          <a
            href={SITE_CONFIG.instagram}
            target="_blank"
            rel="noopener noreferrer"
            style={{ color: "var(--gold, #d9b56a)", textDecoration: "none" }}
          >
            <strong>@mehndi_booking_studio</strong>
          </a>
        </div>
        <div className="conversation-row">
          <span>Bookings</span>
          <strong>By appointment</strong>
        </div>
        <div className="conversation-row">
          <span>Location</span>
          <strong>73, Near Adarsh Park, Sri Ganganagar, Rajasthan</strong>
        </div>
      </div>
    </section>
  );
}
