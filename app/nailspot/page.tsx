"use client";

import React, { useEffect } from "react";
import Script from "next/script";
import "./nailspot.css";
import { IconArrowLeft, IconArrowRight } from "@/components/Icons";
import { SALON } from "@/components/nailspot/data";

const MEHNDI_STUDIO_URL = "/";
const topStripItems = SALON.gallery.filter((_, i) => i % 2 === 0);
const bottomStripItems = SALON.gallery.filter((_, i) => i % 2 !== 0);

export default function NailspotPage() {
  useEffect(() => {
    document.body.classList.add("nailspot-theme");

    // Ensure iOS Safari bfcache (back-forward navigation) performs a clean reload
    const handlePageShow = (e: PageTransitionEvent) => {
      if (e.persisted) {
        window.location.reload();
      }
    };
    window.addEventListener("pageshow", handlePageShow);

    // Fallback: Ensure loader is dismissed if script execution has any delay
    const loader = document.getElementById("loader");
    const loaderTimer = setTimeout(() => {
      if (loader && !loader.classList.contains("done")) {
        loader.classList.add("done");
      }
    }, 450);

    return () => {
      window.removeEventListener("pageshow", handlePageShow);
      clearTimeout(loaderTimer);
      document.body.classList.remove("nailspot-theme");
    };
  }, []);

  return (
    <div className="nailspot-page">
      <a className="skip" href="#main">
        Skip to content
      </a>

      <div id="loader" aria-hidden="true">
        <b className="loader-brand" data-logo>
          <span className="brand-main">NailSpot</span>
          <small className="brand-sub">BY PINKU</small>
        </b>
        <i />
      </div>

      <div id="cursor" aria-hidden="true" />
      <div id="progress" aria-hidden="true" />

      {/* Header */}
      <header>
        <a className="logo" href="#home" data-logo>
          <span className="brand-main">NailSpot</span>
          <small className="brand-sub">BY PINKU</small>
        </a>
        <nav id="nav" aria-label="Main">
          <ul>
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
            <li>
              <a href="#contact">Contact</a>
            </li>
          </ul>
        </nav>
        <div className="header-actions">
          <a className="btn" href={MEHNDI_STUDIO_URL}>
            Sundar Mehandi Artist
          </a>
          <a className="btn" href="#book">
            Book appointment
          </a>
        </div>
        {/* Mobile-only quick-switch to Mehndi */}
        <a
          href={MEHNDI_STUDIO_URL}
          className="nailspot-mobile-switch"
          aria-label="Explore Sundar Mehandi Artist"
        >
          <span>Mehandi</span>
          <IconArrowRight size={10} />
        </a>
        <button
          id="menu"
          type="button"
          aria-expanded="false"
          aria-controls="nav"
        >
          Menu
        </button>
      </header>

      {/* Main Content */}
      <main id="main">
        {/* Hero Section */}
        <section id="home">
          <div className="stage" id="stage">
            <div className="ghostword" id="ghost" aria-hidden="true">
              the art of nails, the art of you
            </div>
            <div
              className="floater"
              data-depth="1"
              data-art="chrome"
              style={
                {
                  "--w": "clamp(34px,4vw,64px)",
                  left: "46%",
                  top: "16%",
                  rotate: "-24deg",
                } as React.CSSProperties
              }
            />
            <div
              className="floater"
              data-depth="2"
              data-art="french"
              style={
                {
                  "--w": "clamp(30px,5vw,80px)",
                  left: "91%",
                  top: "24%",
                  rotate: "28deg",
                } as React.CSSProperties
              }
            />
            <div
              className="floater"
              data-depth="1.4"
              data-art="swirl"
              style={
                {
                  "--w": "clamp(26px,3.4vw,54px)",
                  left: "51%",
                  top: "72%",
                  rotate: "36deg",
                } as React.CSSProperties
              }
            />
            <canvas
              id="gl"
              role="img"
              aria-label="A rotating 3D NailSpot by Pinku nail polish bottle with nail art orbiting it"
            />
            <div className="stagebox" id="boxA" />
            <div className="stagebox" id="boxB" />
            <div className="copy" id="heroCopy">
              <h1 aria-label="Your nails. Your statement.">
                <span style={{ "--d": 0 } as React.CSSProperties}>
                  <i>Your</i>
                </span>
                <span style={{ "--d": 1 } as React.CSSProperties}>
                  <i>Nails.</i>
                </span>
                <span style={{ "--d": 2 } as React.CSSProperties}>
                  <i>Your</i>
                </span>
                <span style={{ "--d": 3 } as React.CSSProperties}>
                  <i>Statement.</i>
                </span>
              </h1>
              <p>
                Where creativity meets elegance. Experience beautiful nail art,
                exceptional care, and designs that make every moment feel
                special.
              </p>
              <div className="row">
                <a className="btn" href="#book">
                  Book appointment
                </a>
              </div>
            </div>
            <div className="shades" id="shades">
              <h2>Find your shade.</h2>
              <p>
                Tap a colour to pour it into the bottle. We will add it to your
                booking note.
              </p>
              <div
                className="swatches"
                id="swatches"
                role="group"
                aria-label="Polish shades"
              />
              <div id="shadeName" aria-live="polite" />
              <a className="btn" href="#book" id="wear">
                Book with this shade
              </a>
            </div>
            <a className="cue" id="cue" href="#about">
              <i />
              SCROLL TO DISCOVER THE ART
            </a>
          </div>
        </section>

        {/* About Section */}
        <section id="about">
          <div>
            <h2 className="h2" data-split>
              Beauty is in the details.
            </h2>
            <p id="story">
              At NailSpot by Pinku, we believe beautiful nails are more than
              just a beauty treatment. They are an expression of personality,
              confidence, and creativity. From timeless elegance to bold
              contemporary designs, we make every appointment a special
              experience.
            </p>
          </div>
          <div className="collage">
            <div
              className="photo a unveil"
              data-par=".05"
              data-src="/images/nailspot/about-1.svg"
              data-scene="rose,burgundy,2,1.25"
              data-alt="Rose and burgundy nail set"
            />
            <div
              className="photo b unveil"
              data-par="-.09"
              data-src="/images/nailspot/IMG_9688.PNG"
              data-scene="french,pearl,0,1.33"
              data-alt="Nail art design"
            />
          </div>
        </section>

        {/* Trust Section */}
        <section id="trust" aria-label="Our achievements">
          <div className="big">
            <span data-count="17000">17,000</span>+
          </div>
          <h2 data-split>Satisfied customers</h2>
          <div className="claims">
            <div>
              <strong>
                <span data-count="100">100</span>%
              </strong>
              <span>Dedicated attention</span>
            </div>
            <div>
              <strong data-split>Premium</strong>
              <span>Quality nail care</span>
            </div>
            <div>
              <strong data-split>Endless</strong>
              <span>Creative possibilities</span>
            </div>
          </div>
        </section>

        {/* Services Section */}
        <section id="services">
          <div className="head">
            <h2 className="h2" data-split>
              The beauty menu
            </h2>
            <p className="lead">
              Choose a service and we will carry it straight into your booking.
            </p>
          </div>
          <div className="cards" id="cards" />
          <p className="note" id="svcNote" />
        </section>

        {/* Why Us Section */}
        <section id="why">
          <div className="pin" id="pin">
            <h2 className="h2" data-split>
              Not just nails. An experience.
            </h2>
            <ol className="track" id="track">
              <li>
                <b>01</b>
                <div>
                  <h3>Personalized designs</h3>
                  <p>
                    Every design reflects your personality and individual style.
                  </p>
                </div>
              </li>
              <li>
                <b>02</b>
                <div>
                  <h3>Premium products</h3>
                  <p>
                    Carefully selected products for beautiful finishes and
                    quality results.
                  </p>
                </div>
              </li>
              <li>
                <b>03</b>
                <div>
                  <h3>Hygiene first</h3>
                  <p>
                    A clean, comfortable, and professional nail care
                    environment.
                  </p>
                </div>
              </li>
              <li>
                <b>04</b>
                <div>
                  <h3>Dedicated appointments</h3>
                  <p>Your appointment deserves our complete attention.</p>
                </div>
              </li>
              <li>
                <b>05</b>
                <div>
                  <h3>Creative expertise</h3>
                  <p>
                    From minimalist designs to intricate nail art, creativity
                    has no limits.
                  </p>
                </div>
              </li>
              <li>
                <b>06</b>
                <div>
                  <h3>Best quality, best prices</h3>
                  <p>
                    Premium beauty experiences with value that makes you smile.
                  </p>
                </div>
              </li>
            </ol>
          </div>
        </section>

        {/* Gallery Section */}
        <section id="gallery">
          <div className="head">
            <h2 className="h2" data-split>
              The art of beautiful nails
            </h2>
            <p className="lead">
              Six collections, from barely-there to full drama. Tap any set to
              see it full screen.
            </p>
          </div>
          <div
            className="gallery-marquee"
            aria-label="Nail art marquee gallery"
          >
            <div className="strip-wrap strip-top">
              <div className="strip-track">
                <div className="strip one">
                  {topStripItems.map((item, idx) => (
                    <button
                      key={`top-${idx}`}
                      type="button"
                      tabIndex={-1}
                      data-title={item.title}
                      aria-label={`View ${item.title}, ${item.cat}`}
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={item.image}
                        alt={item.title}
                        loading="eager"
                        decoding="async"
                      />
                    </button>
                  ))}
                </div>
                <div className="strip one-clone" aria-hidden="true">
                  {topStripItems.map((item, idx) => (
                    <button
                      key={`top-c-${idx}`}
                      type="button"
                      tabIndex={-1}
                      data-title={item.title}
                      aria-label={`View ${item.title}, ${item.cat}`}
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={item.image}
                        alt={item.title}
                        loading="eager"
                        decoding="async"
                      />
                    </button>
                  ))}
                </div>
              </div>
            </div>
            <div className="strip-wrap strip-bottom">
              <div className="strip-track reverse">
                <div className="strip two">
                  {bottomStripItems.map((item, idx) => (
                    <button
                      key={`bot-${idx}`}
                      type="button"
                      tabIndex={-1}
                      data-title={item.title}
                      aria-label={`View ${item.title}, ${item.cat}`}
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={item.image}
                        alt={item.title}
                        loading="eager"
                        decoding="async"
                      />
                    </button>
                  ))}
                </div>
                <div className="strip two-clone" aria-hidden="true">
                  {bottomStripItems.map((item, idx) => (
                    <button
                      key={`bot-c-${idx}`}
                      type="button"
                      tabIndex={-1}
                      data-title={item.title}
                      aria-label={`View ${item.title}, ${item.cat}`}
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={item.image}
                        alt={item.title}
                        loading="eager"
                        decoding="async"
                      />
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
          <div
            className="filters"
            id="filters"
            role="group"
            aria-label="Filter gallery by collection"
          />
          <div className="masonry" id="masonry" />
          <p className="note" id="galNote" />
        </section>

        {/* Booking Form Section */}
        <section id="book">
          <div className="intro">
            <h2 className="h2" data-split>
              Your next nail moment starts here.
            </h2>
            <p id="bookIntro" />
          </div>
          <form id="form" noValidate>
            <div className="f">
              <label htmlFor="name">Your name</label>
              <input
                id="name"
                name="name"
                autoComplete="name"
                maxLength={80}
                required
                aria-describedby="e-name"
              />
              <span className="err" id="e-name" />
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
                aria-describedby="e-mobile"
              />
              <span className="err" id="e-mobile" />
            </div>
            <div className="f full">
              <label htmlFor="service">Service</label>
              <select
                id="service"
                name="service"
                required
                aria-describedby="e-service"
              >
                <option value="">Choose a service</option>
              </select>
              <span className="err" id="e-service" />
            </div>
            <div className="f full">
              <label htmlFor="date">Preferred date</label>
              <input
                id="date"
                name="date"
                type="date"
                required
                aria-describedby="e-date"
              />
              <span className="err" id="e-date" />
            </div>
            <fieldset className="full" aria-describedby="e-slot">
              <legend>Preferred time</legend>
              <div id="slots" />
              <p id="slotMsg" aria-live="polite" />
              <span className="err" id="e-slot" />
            </fieldset>
            <div className="f full">
              <label htmlFor="note">Design idea or message (optional)</label>
              <textarea id="note" name="note" maxLength={500} />
            </div>
            <div className="trap" aria-hidden="true">
              <label>
                Leave empty
                <input name="website" tabIndex={-1} autoComplete="off" />
              </label>
            </div>
            <button className="btn full" id="submit" type="submit">
              Book my appointment
            </button>
            <div
              className="status"
              id="status"
              role="status"
              tabIndex={-1}
              hidden
            />
          </form>
        </section>

        {/* Reviews Section */}
        <section id="reviews">
          <div className="head">
            <h2 className="h2" data-split>
              Beauty that speaks for itself.
            </h2>
            <div className="row">
              <button
                className="round"
                type="button"
                data-slide="-1"
                aria-label="Previous review"
              >
                <IconArrowLeft size={18} />
              </button>
              <button
                className="round"
                type="button"
                data-slide="1"
                aria-label="Next review"
              >
                <IconArrowRight size={18} />
              </button>
            </div>
          </div>
          <div id="carousel" tabIndex={0} aria-label="Customer reviews" />
        </section>

        {/* Contact Section */}
        <section id="contact">
          <h2 className="h2" data-split>
            Let’s make your nails unforgettable.
          </h2>
          <div className="ways" id="ways" />
          <div className="visit">
            <div className="info">
              <div>
                <h3>Visit the salon</h3>
                <div id="addr" />
              </div>
              <div>
                <h3>Business hours</h3>
                <div id="hours" />
              </div>
              <div>
                <h3>Appointments</h3>
                <p>
                  Pick your service, date and time in the booking form. For
                  bridal sets or detailed art, share your idea in the message
                  box so we can plan enough time.
                </p>
              </div>
            </div>
            <div id="map" />
          </div>
        </section>

        {/* Finale Section */}
        <section id="finale">
          <div id="rain" aria-hidden="true" />
          <h2 data-split>Girls, you deserve that perfect set.</h2>
          <p className="rhyme">
            <span>“Once your nails are done and shining bright,</span>
            <span>You won’t resist coming back for another delight!”</span>
          </p>
          <h3 data-split>Ready to fall in love with your nails?</h3>
          <a className="btn light" href="#book">
            Book your appointment
          </a>
          <br />
          <a className="logo" href="#home" data-logo>
            <span className="brand-main">NailSpot</span>
            <small className="brand-sub">BY PINKU</small>
          </a>
        </section>
      </main>

      {/* Footer */}
      <footer>
        <div className="cols">
          <div>
            <a className="logo" href="#home" data-logo>
              <span className="brand-main">NailSpot</span>
              <small className="brand-sub">BY PINKU</small>
            </a>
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
            <ul id="fNav" />
          </div>
          <div>
            <h2>Services</h2>
            <ul id="fSvc" />
          </div>
          <div>
            <h2>Reach us</h2>
            <ul id="fContact" />
          </div>
        </div>
        <p className="tagline">Made with love. Finished with perfection.</p>
        <p className="legal">
          © <span id="year" /> NailSpot by Pinku. All rights reserved.
        </p>
      </footer>

      {/* Gallery Viewer Dialog */}
      <dialog id="viewer" aria-label="Gallery image viewer">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img id="vImg" alt="" />
        <p id="vCap" aria-live="polite" />
        <div className="row">
          <button type="button" data-v="-1">
            Previous
          </button>
          <button type="button" data-v="0" autoFocus>
            Close
          </button>
          <button type="button" data-v="1">
            Next
          </button>
        </div>
      </dialog>

      {/* Next.js Script: Loads the client engine after interactive */}
      <Script src="/js/nailspot-engine.js" strategy="afterInteractive" />
    </div>
  );
}
