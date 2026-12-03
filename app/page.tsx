"use client";

import React, { useState, useEffect } from "react";
import {
  CursorGlow,
  Navbar,
  Hero,
  Marquee,
  StorySection,
  DesignGallery,
  StylesSection,
  StudioExperience,
  WeddingMemories,
  MomentsSlider,
  WhyChooseUs,
  AboutArtist,
  QuoteSection,
  ConversationContact,
  BookingSection,
  StudioCollab,
  Footer,
  Lightbox,
} from "@/components";

export default function Home() {
  const [lightboxImage, setLightboxImage] = useState<{
    src: string;
    alt: string;
  } | null>(null);

  // IntersectionObserver for reveal animation across sections & bfcache safety
  useEffect(() => {
    const handlePageShow = (e: PageTransitionEvent) => {
      if (e.persisted) {
        window.location.reload();
      }
    };
    window.addEventListener("pageshow", handlePageShow);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("show");
            observer.unobserve(e.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
    return () => {
      window.removeEventListener("pageshow", handlePageShow);
      observer.disconnect();
    };
  }, []);

  return (
    <div className="mehndi-app">
      <CursorGlow />
      <Navbar />
      <main>
        <Hero />
        <Marquee />
        <StorySection />
        <DesignGallery onSelectImage={setLightboxImage} />
        <StylesSection />
        <StudioExperience />
        <WeddingMemories />
        <MomentsSlider />
        <WhyChooseUs />
        <AboutArtist />
        <QuoteSection />
        <ConversationContact />
        <BookingSection />
        <StudioCollab />
      </main>
      <Footer />
      <Lightbox image={lightboxImage} onClose={() => setLightboxImage(null)} />
    </div>
  );
}
