import React, { useEffect, useRef, useState } from 'react';
import { gsap, ScrollTrigger } from '../lib/gsapSetup';

const GALLERY_SLIDES = [
  { id: 'gallery-1', label: '01' },
  { id: 'gallery-2', label: '02' },
  { id: 'gallery-3', label: '03' },
  { id: 'gallery-4', label: '04' },
  { id: 'gallery-5', label: '05' },
];

/**
 * Phase 5: Horizontal Carousel Gallery (5 Blank Boxes + Prev/Next Buttons)
 * - Uses GPU-composited GSAP xPercent, scale, autoAlpha (force3D: true).
 * - Supports Prev/Next buttons, dot indicators, and horizontal touch swipe.
 */
export default function GallerySection({ isDesktop }) {
  const sectionRef = useRef(null);
  const stageRef = useRef(null);
  const cardRefs = useRef([]);
  const touchStartXRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);

  // Entrance reveal when scrolling into the Gallery section
  useEffect(() => {
    const section = sectionRef.current;
    const stage = stageRef.current;
    if (!section || !stage) return;

    const scroller = isDesktop
      ? document.getElementById('mockup-scroll-container') || window
      : window;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        stage,
        { y: 28, autoAlpha: 0, force3D: true },
        {
          y: 0,
          autoAlpha: 1,
          duration: 0.75,
          ease: 'power2.out',
          force3D: true,
          scrollTrigger: {
            trigger: section,
            scroller,
            start: 'top 80%',
            once: true,
          },
        }
      );
    }, sectionRef);

    ScrollTrigger.refresh();

    return () => ctx.revert();
  }, [isDesktop]);

  // Animate horizontal card positions whenever activeIndex changes
  useEffect(() => {
    const total = GALLERY_SLIDES.length;

    GALLERY_SLIDES.forEach((_, idx) => {
      const card = cardRefs.current[idx];
      if (!card) return;

      let offset = idx - activeIndex;
      // Shortest wrap-around offset for seamless circular feel
      if (offset > total / 2) offset -= total;
      if (offset < -total / 2) offset += total;

      let targetX = offset * 82;
      let targetScale = 0.84;
      let targetAlpha = 0;
      let targetZ = 10;

      if (offset === 0) {
        targetX = 0;
        targetScale = 1;
        targetAlpha = 1;
        targetZ = 30;
      } else if (Math.abs(offset) === 1) {
        targetScale = 0.84;
        targetAlpha = 0.48;
        targetZ = 20;
      } else {
        targetX = offset > 0 ? 155 : -155;
        targetScale = 0.76;
        targetAlpha = 0;
        targetZ = 10;
      }

      gsap.to(card, {
        xPercent: targetX,
        scale: targetScale,
        autoAlpha: targetAlpha,
        zIndex: targetZ,
        duration: 0.6,
        ease: 'power3.out',
        force3D: true,
        overwrite: 'auto',
      });
    });
  }, [activeIndex]);

  const handlePrev = () => {
    setActiveIndex((prev) =>
      prev === 0 ? GALLERY_SLIDES.length - 1 : prev - 1
    );
  };

  const handleNext = () => {
    setActiveIndex((prev) =>
      prev === GALLERY_SLIDES.length - 1 ? 0 : prev + 1
    );
  };

  const handleTouchStart = (e) => {
    touchStartXRef.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e) => {
    if (touchStartXRef.current === null) return;
    const diff = e.changedTouches[0].clientX - touchStartXRef.current;
    touchStartXRef.current = null;
    if (Math.abs(diff) < 35) return;
    if (diff < 0) handleNext();
    else handlePrev();
  };

  return (
    <section
      ref={sectionRef}
      aria-label="Wedding Gallery"
      className="relative -mt-10 md:-mt-12 w-full h-[84lvh] md:h-[720px] overflow-hidden flex flex-col items-center justify-center pb-10 px-5"
    >
      <div
        ref={stageRef}
        className="gpu-layer w-full flex flex-col items-center"
      >
        {/* Horizontal Carousel Viewport (5 Blank Boxes) */}
        <div
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          className="relative w-full flex items-center justify-center"
        >
          <div className="relative w-[78%] max-w-[290px] aspect-[3/4] flex items-center justify-center">
            {GALLERY_SLIDES.map((slide, idx) => (
              <div
                key={slide.id}
                ref={(el) => {
                  cardRefs.current[idx] = el;
                }}
                onClick={() => setActiveIndex(idx)}
                className="gpu-layer absolute inset-0 cursor-pointer rounded-2xl border-2 border-[#B98B52]/70 bg-gradient-to-b from-[#FAF0DF] via-[#F2E2C8] to-[#E6CFAF] p-2.5 shadow-[0_18px_36px_rgba(62,28,12,0.22)]"
              >
                <div className="relative h-full w-full overflow-hidden rounded-xl border border-[#C69C63]/45 bg-[#F6EAD6]/80 flex flex-col items-center justify-center text-center px-4">
                  <span
                    className="text-[11px] uppercase tracking-[0.3em] text-[#8B4D3B]/65"
                    style={{ fontFamily: "'Cinzel', Georgia, serif" }}
                  >
                    Frame {slide.label}
                  </span>
                  <div className="mt-2 h-[1px] w-10 bg-[#B98B52]/40" />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Carousel Navigation Controls (Prev / Dots / Next) */}
        <div className="mt-7 flex items-center justify-center gap-4">
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous gallery frame"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-[#B98B52]/70 bg-[#FAF0DF]/90 text-[#5C261B] shadow-[0_6px_14px_rgba(62,28,12,0.16)] transition-transform duration-200 hover:scale-105 active:scale-95"
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M15 18l-6-6 6-6" />
            </svg>
          </button>

          <div className="flex items-center gap-2">
            {GALLERY_SLIDES.map((slide, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={slide.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-label={`Go to frame ${slide.label}`}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    isActive
                      ? 'w-6 bg-[#5C261B]'
                      : 'w-2 bg-[#B98B52]/55 hover:bg-[#8B4D3B]/70'
                  }`}
                />
              );
            })}
          </div>

          <button
            type="button"
            onClick={handleNext}
            aria-label="Next gallery frame"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-[#B98B52]/70 bg-[#FAF0DF]/90 text-[#5C261B] shadow-[0_6px_14px_rgba(62,28,12,0.16)] transition-transform duration-200 hover:scale-105 active:scale-95"
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M9 18l6-6-6-6" />
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
}
