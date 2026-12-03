"use client";

import React, { useEffect, useRef } from "react";

export default function CursorGlow() {
  const glowRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    // Disable on touch / coarse devices for maximum performance
    if (typeof window === "undefined" || window.matchMedia("(pointer: coarse)").matches) {
      return;
    }

    let mouseX = -400;
    let mouseY = -400;
    let currentX = -400;
    let currentY = -400;
    let rafId: number | null = null;
    let isVisible = false;

    const render = () => {
      // Smooth interpolation for luxury feel with 0 React overhead
      currentX += (mouseX - currentX) * 0.25;
      currentY += (mouseY - currentY) * 0.25;

      if (glowRef.current) {
        glowRef.current.style.transform = `translate3d(${currentX}px, ${currentY}px, 0) translate(-50%, -50%)`;
        if (!isVisible) {
          glowRef.current.style.opacity = "1";
          isVisible = true;
        }
      }

      if (Math.abs(mouseX - currentX) > 0.5 || Math.abs(mouseY - currentY) > 0.5) {
        rafId = requestAnimationFrame(render);
      } else {
        rafId = null;
      }
    };

    const handlePointerMove = (e: PointerEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      if (!rafId) {
        rafId = requestAnimationFrame(render);
      }
    };

    const handlePointerLeave = () => {
      if (glowRef.current) {
        glowRef.current.style.opacity = "0";
        isVisible = false;
      }
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    document.addEventListener("pointerleave", handlePointerLeave);

    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      document.removeEventListener("pointerleave", handlePointerLeave);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  return <div className="cursor-glow" id="glow" ref={glowRef} aria-hidden="true" />;
}
