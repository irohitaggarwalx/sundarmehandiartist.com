"use client";

import React, { useEffect, useRef } from "react";
import { STORY_SCENES } from "@/app/data";
import { IconAsterisk } from "./Icons";

export default function WeddingMemories() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const progressRef = useRef<HTMLSpanElement | null>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const pin = section.querySelector<HTMLElement>(".memories-story-pin");
    const scenes = Array.from(
      section.querySelectorAll<HTMLElement>(".story-scene")
    );
    const progressBar = progressRef.current;
    if (scenes.length === 0) return;

    let rafPending = false;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");

    let lastProgress = -1;

    // Desktop scroll-driven horizontal animation
    const renderDesktop = () => {
      if (reduced.matches) {
        scenes.forEach((scene, i) => {
          scene.style.transform = `translate3d(${i === 0 ? 0 : 110}vw,0,0)`;
        });
        return;
      }

      const rect = section.getBoundingClientRect();
      const vh = window.innerHeight;

      // If section is completely out of viewport, stop updating DOM styles
      if (rect.bottom < -100 || rect.top > vh + 100) {
        return;
      }

      const scrollable = Math.max(1, section.offsetHeight - vh);
      const travelled = Math.min(scrollable, Math.max(0, -rect.top));
      const progress = travelled / scrollable;

      // Only update if progress actually changed
      if (Math.abs(progress - lastProgress) < 0.0005) return;
      lastProgress = progress;

      const position = progress * (scenes.length - 1);

      scenes.forEach((scene, i) => {
        const offset = (i - position) * 100;
        scene.style.transform = `translate3d(${offset}vw,0,0)`;
        scene.style.visibility = Math.abs(offset) < 150 ? "visible" : "hidden";
      });

      if (progressBar) {
        progressBar.style.width = `${progress * 100}%`;
      }
    };

    // Mobile continuous fluid scroll-driven animation (zero gap, smooth lerp interpolation)
    let targetX = 0;
    let currentX = 0;
    let isTouching = false;
    let lerpRunning = false;

    const getMaxScroll = () => {
      if (!pin) return 0;
      const lastScene = scenes[scenes.length - 1];
      if (lastScene) {
        return Math.max(0, lastScene.offsetLeft);
      }
      return Math.max(0, pin.scrollWidth - pin.clientWidth);
    };

    const startLerp = () => {
      if (lerpRunning) return;
      lerpRunning = true;

      const loop = () => {
        if (!pin || isTouching) {
          lerpRunning = false;
          return;
        }

        const maxScroll = getMaxScroll();
        const diff = targetX - currentX;
        if (Math.abs(diff) > 0.5) {
          currentX += diff * 0.18;
          const clampedX = Math.max(0, Math.min(maxScroll, currentX));
          pin.scrollLeft = clampedX;
          if (progressBar && maxScroll > 0) {
            progressBar.style.width = `${Math.min(100, Math.max(0, (clampedX / maxScroll) * 100))}%`;
          }
          requestAnimationFrame(loop);
        } else {
          currentX = Math.max(0, Math.min(maxScroll, targetX));
          pin.scrollLeft = currentX;
          if (progressBar && maxScroll > 0) {
            progressBar.style.width = `${Math.min(100, Math.max(0, (currentX / maxScroll) * 100))}%`;
          }
          lerpRunning = false;
        }
      };

      requestAnimationFrame(loop);
    };

    const renderMobile = () => {
      if (!pin || isTouching) return;

      const rect = section.getBoundingClientRect();
      const vh = window.innerHeight;

      // When section is completely outside of view
      if (rect.bottom < 0 || rect.top > vh) return;

      const maxScroll = getMaxScroll();
      if (maxScroll <= 0) return;

      // Start when section enters view (80% of screen height)
      // Finish when section reaches upper portion so all scenes slide completely
      const startPoint = vh * 0.8;
      const endPoint = 70;
      const totalDistance = Math.max(1, startPoint - endPoint);

      let progress = (startPoint - rect.top) / totalDistance;
      progress = Math.max(0, Math.min(1, progress));

      // Strictly clamp targetX to maxScroll so it never scrolls past the last scene
      targetX = Math.min(maxScroll, Math.max(0, progress * maxScroll));
      startLerp();
    };

    const render = () => {
      rafPending = false;
      if (window.innerWidth <= 640) {
        renderMobile();
      } else {
        renderDesktop();
      }
    };

    const schedule = () => {
      if (!rafPending) {
        rafPending = true;
        requestAnimationFrame(render);
      }
    };

    // Mobile swipe listener: updates progress bar when user swipes with touch
    const onMobileSwipe = () => {
      if (!pin || !progressBar || window.innerWidth > 640) return;
      const maxScroll = getMaxScroll();
      if (pin.scrollLeft > maxScroll) {
        pin.scrollLeft = maxScroll;
      }
      if (isTouching) {
        currentX = targetX = pin.scrollLeft;
        if (maxScroll > 0) {
          const p = pin.scrollLeft / maxScroll;
          progressBar.style.width = `${Math.min(100, Math.max(0, p * 100))}%`;
        }
      }
    };

    const onTouchStart = () => {
      isTouching = true;
    };

    const onTouchEnd = () => {
      isTouching = false;
      if (pin) {
        const maxScroll = getMaxScroll();
        currentX = targetX = Math.min(maxScroll, Math.max(0, pin.scrollLeft));
      }
    };

    const checkLayout = () => {
      if (window.innerWidth <= 640) {
        scenes.forEach((scene) => {
          scene.style.transform = "";
          scene.style.visibility = "";
        });
        if (pin) {
          const maxScroll = getMaxScroll();
          currentX = targetX = Math.min(maxScroll, Math.max(0, pin.scrollLeft));
        }
        renderMobile();
      } else {
        renderDesktop();
      }
    };

    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", checkLayout);

    if (pin) {
      pin.addEventListener("scroll", onMobileSwipe, { passive: true });
      pin.addEventListener("touchstart", onTouchStart, { passive: true });
      pin.addEventListener("touchend", onTouchEnd, { passive: true });
    }

    checkLayout();

    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", checkLayout);
      if (pin) {
        pin.removeEventListener("scroll", onMobileSwipe);
        pin.removeEventListener("touchstart", onTouchStart);
        pin.removeEventListener("touchend", onTouchEnd);
      }
    };
  }, []);

  return (
    <section
      className="memories-story"
      id="wedding-memories"
      aria-label="Celebrations and occasions"
      ref={sectionRef}
    >
      <div className="memories-story-pin">
        <div className="story-progress" aria-hidden="true">
          <span id="storyProgress" ref={progressRef} />
        </div>

        {STORY_SCENES.map((scene, idx) => (
          <article
            key={scene.id}
            className={`story-scene ${scene.sceneClass}`}
            data-scene={scene.id}
          >
            <div className="story-scene-copy">
              <div
                className="kicker"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "8px",
                }}
              >
                <IconAsterisk size={11} />
                {scene.kicker.replace(/^✳\s*/, "")}
              </div>
              <h2>
                {scene.titleBefore}
                <em>{scene.titleEm}</em>
                {scene.titleAfter}
              </h2>
              <p>{scene.description}</p>
            </div>

            <div className="story-scene-visuals">
              <figure className="story-photo story-photo-1">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={scene.photo1.src}
                  alt={scene.photo1.alt}
                  loading={idx === 0 ? "eager" : "lazy"}
                  decoding="async"
                />
              </figure>
              <figure className="story-photo story-photo-2">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={scene.photo2.src}
                  alt={scene.photo2.alt}
                  loading={idx === 0 ? "eager" : "lazy"}
                  decoding="async"
                />
              </figure>
            </div>

            <span className="story-scene-count">
              {scene.countText.split("—")[0]}
              <i>—</i>
              {scene.countText.split("—")[1]}
            </span>
          </article>
        ))}
      </div>
    </section>
  );
}
