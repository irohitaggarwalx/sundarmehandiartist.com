"use client";

import React, { useEffect } from "react";
import { GalleryItem } from "./data";
import { IconClose } from "@/components/Icons";

interface NailspotViewerProps {
  item: GalleryItem | null;
  onClose: () => void;
}

export default function NailspotViewer({ item, onClose }: NailspotViewerProps) {
  useEffect(() => {
    if (item) {
      document.body.style.overflow = "hidden";
      const handleKeyDown = (e: KeyboardEvent) => {
        if (e.key === "Escape") onClose();
      };
      window.addEventListener("keydown", handleKeyDown);
      return () => {
        document.body.style.overflow = "";
        window.removeEventListener("keydown", handleKeyDown);
      };
    } else {
      document.body.style.overflow = "";
    }
  }, [item, onClose]);

  if (!item) return null;

  return (
    <div
      className="viewer-overlay"
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 9999,
        background: "rgba(32, 19, 23, 0.85)",
        backdropFilter: "blur(8px)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "20px",
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        className="viewer-content"
        style={{
          background: "var(--card)",
          borderRadius: "var(--radius-md)",
          padding: "32px",
          maxWidth: "460px",
          width: "100%",
          textAlign: "center",
          position: "relative",
          boxShadow: "var(--shadow-lg)",
        }}
      >
        <button
          type="button"
          onClick={onClose}
          style={{
            position: "absolute",
            top: "14px",
            right: "14px",
            border: "none",
            background: "none",
            cursor: "pointer",
            color: "var(--text)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
          aria-label="Close"
        >
          <IconClose size={20} />
        </button>

        <div
          style={{
            height: "280px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            margin: "16px 0",
            borderRadius: "8px",
            overflow: "hidden",
            background: "var(--card-tint)",
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={item.image}
            alt={item.title}
            style={{
              maxHeight: "100%",
              maxWidth: "100%",
              objectFit: "contain",
            }}
          />
        </div>

        <h3 style={{ margin: "12px 0 4px", color: "var(--text)" }}>
          {item.title}
        </h3>
        <p
          style={{
            margin: "0 0 20px",
            color: "var(--brand)",
            fontSize: "14px",
            fontWeight: "600",
          }}
        >
          {item.cat}
        </p>

        <a className="btn full" href="#book" onClick={onClose}>
          Book this design
        </a>
      </div>
    </div>
  );
}
