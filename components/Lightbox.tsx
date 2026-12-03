"use client";

import React, { useEffect } from "react";
import { IconClose } from "./Icons";

interface LightboxProps {
  image: { src: string; alt: string } | null;
  onClose: () => void;
}

export default function Lightbox({ image, onClose }: LightboxProps) {
  useEffect(() => {
    if (image) {
      document.body.style.overflow = "hidden";
      const handleKeyDown = (e: KeyboardEvent) => {
        if (e.key === "Escape") {
          onClose();
        }
      };
      window.addEventListener("keydown", handleKeyDown);
      return () => {
        document.body.style.overflow = "";
        window.removeEventListener("keydown", handleKeyDown);
      };
    } else {
      document.body.style.overflow = "";
    }
  }, [image, onClose]);

  return (
    <div
      aria-label="Design preview"
      aria-modal="true"
      className={`lightbox ${image ? "open" : ""}`}
      id="lightbox"
      role="dialog"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          onClose();
        }
      }}
    >
      <button
        aria-label="Close preview"
        id="closeLightbox"
        onClick={onClose}
        style={{ display: "flex", alignItems: "center", justifyContent: "center" }}
      >
        <IconClose size={20} />
      </button>
      {image && (
        // eslint-disable-next-line @next/next/no-img-element
        <img alt={image.alt} id="lightboxImg" src={image.src} />
      )}
    </div>
  );
}
