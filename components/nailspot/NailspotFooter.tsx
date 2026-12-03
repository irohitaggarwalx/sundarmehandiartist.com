"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import { SALON } from "./data";

export default function NailspotFooter() {
  useEffect(() => {
    const yr = document.getElementById("nailspotYear");
    if (yr) {
      yr.textContent = String(new Date().getFullYear());
    }
  }, []);

  return (
    <footer>
      <div className="cols">
        <div>
          <Link className="logo" href="#home" data-logo>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              className="brand-image"
              src="/images/nailspot/nail-2.png"
              alt="NailSpot by Pinku"
            />
          </Link>
          <p
            style={{
              marginTop: "16px",
              maxWidth: "24em",
              fontSize: ".9rem",
            }}
          >
            A nail art studio where every set is personal: thoughtful care,
            creative design and a finish you will love looking at.
          </p>
        </div>

        <div>
          <h2>Explore</h2>
          <ul id="fNav">
            <li>
              <a href="#home">Home</a>
            </li>
            <li>
              <a href="#about">About</a>
            </li>
            <li>
              <a href="#services">Services</a>
            </li>
            <li>
              <a href="#gallery">Gallery</a>
            </li>
            <li>
              <a href="#why">Why Us</a>
            </li>
          </ul>
        </div>

        <div>
          <h2>Services</h2>
          <ul id="fSvc">
            <li>Gel Nail Extensions</li>
            <li>Acrylic Nail Extensions</li>
            <li>Bridal Nail Art</li>
            <li>Chrome Nails</li>
            <li>French Nail Art</li>
          </ul>
        </div>

        <div>
          <h2>Reach us</h2>
          <ul id="fContact">
            <li>
              <a href={`tel:${SALON.phone}`}>{SALON.phone}</a>
            </li>
            <li>
              <a
                href={`https://wa.me/${SALON.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                WhatsApp
              </a>
            </li>
            <li>
              <a
                href={SALON.instagram}
                target="_blank"
                rel="noopener noreferrer"
              >
                Instagram
              </a>
            </li>
          </ul>
        </div>
      </div>

      <p className="tagline">Made with love. Finished with perfection.</p>
      <p className="legal">
        © <span id="nailspotYear" /> NailSpot by Pinku. All rights reserved.
      </p>
    </footer>
  );
}
