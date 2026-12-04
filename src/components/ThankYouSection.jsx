import React, { useEffect, useRef } from 'react';
import { gsap, ScrollTrigger } from '../lib/gsapSetup';
import thankYouBg from '../assets/thankyou background.webp';

/**
 * Phase 6: Thank You Arch Section
 * Scales proportionally to full container width (zero stretching), sits flush
 * at the bottom, and animates the Thank You typography sequentially with GSAP.
 */
export default function ThankYouSection({
  isDesktop,
  groomName = 'Aarav',
  brideName = 'Meera',
  message = 'Your presence and blessings mean the world to us as we begin our forever together.',
  closingNote = 'See You in Jaipur',
}) {
  const sectionRef = useRef(null);
  const frameRef = useRef(null);
  const itemRefs = useRef([]);

  useEffect(() => {
    const section = sectionRef.current;
    const frame = frameRef.current;
    if (!section || !frame) return;

    const scroller = isDesktop
      ? document.getElementById('mockup-scroll-container') || window
      : window;

    const ctx = gsap.context(() => {
      const items = itemRefs.current.filter(Boolean);

      gsap.set(frame, { y: 26, scale: 0.94, autoAlpha: 0, force3D: true });
      gsap.set(items, { y: 18, autoAlpha: 0, force3D: true });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          scroller,
          start: 'top 78%',
          once: true,
        },
      });

      tl.to(frame, {
        y: 0,
        scale: 1,
        autoAlpha: 1,
        duration: 0.75,
        ease: 'power2.out',
        force3D: true,
      });

      tl.to(
        items,
        {
          y: 0,
          autoAlpha: 1,
          duration: 0.65,
          stagger: 0.14,
          ease: 'power2.out',
          force3D: true,
        },
        '-=0.35'
      );
    }, sectionRef);

    ScrollTrigger.refresh();

    return () => ctx.revert();
  }, [isDesktop]);

  return (
    <section
      ref={sectionRef}
      aria-label="Thank You"
      className="relative w-full overflow-hidden flex items-end justify-center pt-4 pb-0 px-0"
    >
      <div
        ref={frameRef}
        className="gpu-layer relative w-full flex items-end justify-start"
      >
        <img
          src={thankYouBg}
          alt="Thank You Arch Frame"
          loading="eager"
          decoding="sync"
          draggable={false}
          className="block w-[114.5%] max-w-none -mb-[8.5%] h-auto shrink-0 select-none [filter:drop-shadow(0_16px_26px_rgba(52,24,10,0.24))_drop-shadow(0_4px_8px_rgba(38,16,6,0.16))]"
          style={{ marginLeft: 'calc(-8.2% - 5px)' }}
        />

        {/* Staggered Thank You Typography inside the Arch */}
        <div className="pointer-events-none absolute top-[22%] bottom-[7%] inset-x-0 mx-auto z-10 w-[82%] flex flex-col items-center justify-center text-center px-3">
          <span
            ref={(el) => {
              itemRefs.current[0] = el;
            }}
            className="gpu-layer text-[11.5px] uppercase tracking-[0.28em] text-[#8B4D3B]/90"
            style={{ fontFamily: "'Cinzel', Georgia, serif" }}
          >
            With Love &amp; Gratitude
          </span>

          <h2
            ref={(el) => {
              itemRefs.current[1] = el;
            }}
            className="gpu-layer mt-2.5 text-[54px] leading-none font-normal text-[#5C261B]"
            style={{ fontFamily: "'Great Vibes', cursive" }}
          >
            Thank You
          </h2>

          <div
            ref={(el) => {
              itemRefs.current[2] = el;
            }}
            className="gpu-layer my-4 h-[1px] w-20 bg-gradient-to-r from-transparent via-[#A66A38]/70 to-transparent"
          />

          <p
            ref={(el) => {
              itemRefs.current[3] = el;
            }}
            className="gpu-layer text-[15.5px] leading-relaxed text-[#6E3B2B]/90 max-w-[270px]"
          >
            {message}
          </p>

          <div
            ref={(el) => {
              itemRefs.current[4] = el;
            }}
            className="gpu-layer mt-6 flex flex-col items-center"
          >
            <p
              className="text-[20px] font-semibold uppercase tracking-[0.16em] text-[#5C261B]"
              style={{ fontFamily: "'Cinzel', Georgia, serif" }}
            >
              {groomName}{' '}
              <span
                className="normal-case font-normal text-[28px] text-[#A66A38] mx-1 align-middle"
                style={{ fontFamily: "'Great Vibes', cursive" }}
              >
                &amp;
              </span>{' '}
              {brideName}
            </p>

            <span
              className="mt-2.5 text-[12px] uppercase tracking-[0.26em] text-[#9A6338]"
              style={{ fontFamily: "'Cinzel', Georgia, serif" }}
            >
              {closingNote}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
