import React from "react";
import { SALON, ServiceItem } from "./data";

export default function NailspotServices({
  onSelectService,
}: {
  onSelectService?: (serviceName: string) => void;
}) {
  const services: ServiceItem[] = SALON.services || [];

  return (
    <section id="services">
      <div className="head">
        <h2 className="h2" data-split>
          The beauty menu
        </h2>
        <p className="lead">
          Choose a service and we will carry it straight into your booking.
        </p>
      </div>

      <div className="cards" id="cards">
        {services.map((svc, i) => (
          <article
            key={i}
            className="card"
            data-name={svc.name}
            onClick={() => onSelectService && onSelectService(svc.name)}
          >
            <div className="photo">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={svc.image}
                alt={`${svc.name} nail design`}
                loading="lazy"
              />
            </div>
            <h3>{svc.name}</h3>
            <p>{svc.text}</p>
            <button
              type="button"
              className="btn"
              aria-label={`Book this service: ${svc.name}`}
              onClick={(e) => {
                e.stopPropagation();
                if (onSelectService) onSelectService(svc.name);
              }}
            >
              Book this service
            </button>
          </article>
        ))}

        <article className="card help">
          <h3>Not sure what to pick?</h3>
          <p>Describe the look you want and we will help you choose.</p>
          <a className="btn light" href="#contact">
            Contact us
          </a>
        </article>
      </div>

      <p className="note" id="svcNote" />
    </section>
  );
}
