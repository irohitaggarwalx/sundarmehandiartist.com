"use client";

import { useEffect } from "react";

export default function SecurityGuard() {
  useEffect(() => {
    // Block Dragging of Images only; Right-click and DevTools Inspect shortcuts are allowed
    const handleDragStart = (e: DragEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && target.tagName.toLowerCase() === "img") {
        e.preventDefault();
        return false;
      }
    };

    window.addEventListener("dragstart", handleDragStart, { capture: true });

    return () => {
      window.removeEventListener("dragstart", handleDragStart, { capture: true });
    };
  }, []);

  return null;
}

