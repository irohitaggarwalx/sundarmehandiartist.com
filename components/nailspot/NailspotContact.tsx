import React from "react";
import { SALON } from "./data";
import { IconArrowUpRight } from "@/components/Icons";

export default function NailspotContact() {
  return (
    <section id="contact">
      <h2 className="h2" data-split>
        Let’s make your nails unforgettable.
      </h2>

      <div className="ways" id="ways">
        <a className="btn" href={`tel:${SALON.phone}`}>
          Call {SALON.phone}
        </a>
        <a
          className="btn"
          href={`https://wa.me/${SALON.whatsapp}`}
          target="_blank"
          rel="noopener noreferrer"
        >
          WhatsApp Us
        </a>
        <a
          className="btn"
          href={SALON.instagram}
          target="_blank"
          rel="noopener noreferrer"
        >
          Instagram
        </a>
      </div>

      <div className="visit">
        <div className="info">
          <div>
            <h3>Visit the salon</h3>
            <div id="addr">{SALON.address}</div>
          </div>
          <div>
            <h3>Business hours</h3>
            <div id="hours">
              {SALON.hours?.map(([days, time], i) => (
                <div key={i}>
                  <strong>{days}</strong>: {time}
                </div>
              ))}
            </div>
          </div>
          <div>
            <h3>Appointments</h3>
            <p>
              Pick your service, date and time in the booking form. For bridal
              sets or detailed art, share your idea in the message box so we
              can plan enough time.
            </p>
          </div>
        </div>

        <div id="map">
          <a
            className="btn"
            href={SALON.mapsLink}
            target="_blank"
            rel="noopener noreferrer"
          >
            Open in Google Maps <IconArrowUpRight size={13} />
          </a>
        </div>
      </div>
    </section>
  );
}
