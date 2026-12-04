import React, { useEffect, useRef } from 'react';
import { gsap, ScrollTrigger } from '../lib/gsapSetup';
import heroImg from '../assets/hero image.jpg';
import windowImg from '../assets/opening page window.webp';

/**
 * Phase 2: Opening Jharokha Window + Hero Image Reveal
 * - Uses a sticky viewport stage inside a locked-height scroll track so it works
 *   seamlessly inside the 3D-tilting iPhone mockup without position:fixed jitter.
 * - GSAP ScrollTrigger scrubs GPU-composited scale & opacity (force3D: true).
 */
export default function OpeningHero({
  isDesktop,
  groomName = 'Aarav',
  brideName = 'Meera',
}) {
  const trackRef = useRef(null);
  const windowLayerRef = useRef(null);
  const heroLayerRef = useRef(null);
  const coupleNameRef = useRef(null);
  const scrollHintRef = useRef(null);

  useEffect(() => {
    const track = trackRef.current;
    const windowLayer = windowLayerRef.current;
    const heroLayer = heroLayerRef.current;
    const coupleName = coupleNameRef.current;
    const scrollHint = scrollHintRef.current;

    if (!track || !windowLayer || !heroLayer) return;

    const scroller = isDesktop
      ? document.getElementById('mockup-scroll-container') || window
      : window;

    const ctx = gsap.context(() => {
      // Initial locked GPU states
      gsap.set(windowLayer, {
        scale: 1,
        autoAlpha: 1,
        transformOrigin: '50% 46%',
        force3D: true,
      });

      gsap.set(heroLayer, {
        scale: 1.08,
        transformOrigin: '50% 55%',
        force3D: true,
      });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: track,
          scroller,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 1.4,
          invalidateOnRefresh: true,
        },
      });

      // Couple name & scroll cue fade out smoothly as user begins scrolling
      if (coupleName) {
        tl.to(
          coupleName,
          {
            autoAlpha: 0,
            y: 16,
            duration: 0.22,
            ease: 'power1.out',
            force3D: true,
          },
          0
        );
      }

      if (scrollHint) {
        tl.to(
          scrollHint,
          {
            autoAlpha: 0,
            y: -14,
            duration: 0.18,
            ease: 'power1.out',
            force3D: true,
          },
          0
        );
      }

      // Jharokha window zooms smoothly past the viewport
      tl.to(
        windowLayer,
        {
          scale: 6.8,
          duration: 0.88,
          ease: 'power2.inOut',
          force3D: true,
        },
        0
      );

      // Fade out the zoomed window frame cleanly at the end of the reveal
      tl.to(
        windowLayer,
        {
          autoAlpha: 0,
          duration: 0.22,
          ease: 'power1.in',
          force3D: true,
        },
        0.72
      );

      // Hero image settles from 1.08 -> 1.00 for subtle depth parallax
      tl.to(
        heroLayer,
        {
          scale: 1,
          duration: 1,
          ease: 'power2.out',
          force3D: true,
        },
        0
      );
    }, trackRef);

    ScrollTrigger.refresh();

    return () => ctx.revert();
  }, [isDesktop]);

  return (
    <section
      ref={trackRef}
      aria-label="Wedding Invitation Opening"
      className="relative w-full h-[3400px]"
    >
      {/* Sticky Viewport Stage (static lvh locks height when iOS Safari bar collapses) */}
      <div className="sticky top-0 w-full h-[100lvh] md:h-[852px] overflow-hidden bg-[#EFE2CE]">
        {/* Layer 1: Hero Image (revealed through the jharokha arch) */}
        <div
          ref={heroLayerRef}
          className="gpu-layer absolute inset-0 z-10 w-full h-full"
        >
          <img
            src={heroImg}
            alt="Wedding Couple in Jaipur"
            loading="eager"
            decoding="sync"
            draggable={false}
            className="w-full h-full object-cover object-center select-none"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/10 via-transparent to-transparent"
          />
        </div>

        {/* Seamless bottom feather blending hero image into the next section */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 z-[15] h-[28%]"
          style={{
            background:
              'linear-gradient(to bottom, rgba(234, 214, 188, 0) 0%, rgba(234, 214, 188, 0.55) 58%, #EAD6BC 100%)',
          }}
        />

        {/* Layer 2: Opening Page Jharokha Window + Masked Wall Overlay */}
        <div
          ref={windowLayerRef}
          className="gpu-layer pointer-events-none absolute inset-0 z-20 flex items-center justify-center pb-[28%]"
        >
          {/* Wrapper locked to jharokha proportions so the arch mask aligns at every viewport size */}
          <div className="relative w-[66%] max-w-[265px] aspect-[9/16] flex items-center justify-center">
            {/* Solid Jaipur Sandstone Wall with Vector Arch Cutout behind the jharokha */}
            <svg
              aria-hidden="true"
              viewBox="0 0 100 178"
              className="absolute inset-0 w-full h-full overflow-visible"
              preserveAspectRatio="xMidYMid meet"
            >
              <defs>
                <mask id="jharokha-arch-mask">
                  {/* White = opaque wall everywhere outside */}
                  <rect x="-300" y="-300" width="700" height="800" fill="white" />
                  {/* Black = transparent arch opening hidden behind jharokha inner frame */}
                  <path
                    d="M 26 146 L 26 92 A 24 24 0 0 1 74 92 L 74 146 Z"
                    fill="black"
                  />
                </mask>
                <radialGradient id="jaipur-wall-grad" cx="50%" cy="48%" r="70%">
                  <stop offset="0%" stopColor="#F5E9D6" />
                  <stop offset="65%" stopColor="#EAD6BC" />
                  <stop offset="100%" stopColor="#DFC4A3" />
                </radialGradient>
                <clipPath id="jharokha-inner-clip">
                  <path d="M 26 146 L 26 92 A 24 24 0 0 1 74 92 L 74 146 Z" />
                </clipPath>
                <filter id="inner-arch-blur" x="-20%" y="-20%" width="140%" height="140%">
                  <feGaussianBlur stdDeviation="2.2" />
                </filter>
              </defs>
              <rect
                x="-300"
                y="-300"
                width="700"
                height="800"
                fill="url(#jaipur-wall-grad)"
                mask="url(#jharokha-arch-mask)"
              />
              {/* Subtle recessed inner shadow inside the arch opening */}
              <g clipPath="url(#jharokha-inner-clip)">
                <path
                  d="M 26 146 L 26 92 A 24 24 0 0 1 74 92 L 74 146 Z"
                  fill="none"
                  stroke="rgba(34, 15, 6, 0.62)"
                  strokeWidth="4.5"
                  filter="url(#inner-arch-blur)"
                />
              </g>
            </svg>

            {/* Jharokha Window PNG/WebP with soft outer & rim drop-shadow */}
            <img
              src={windowImg}
              alt="Jaipur Jharokha Window"
              loading="eager"
              decoding="sync"
              draggable={false}
              className="relative z-10 w-full h-full object-contain select-none [filter:drop-shadow(0_14px_22px_rgba(40,18,8,0.38))_drop-shadow(0_4px_7px_rgba(32,14,6,0.28))]"
            />
          </div>
        </div>

        {/* Layer 3: Couple Name below the window */}
        <div
          ref={coupleNameRef}
          className="gpu-layer pointer-events-none absolute bottom-[17%] left-0 right-0 z-30 flex flex-col items-center text-center px-6"
        >
          <span
            className="text-[9.5px] uppercase tracking-[0.34em] text-[#8B4D3B]/85 mb-1.5"
            style={{ fontFamily: "'Cinzel', Georgia, serif" }}
          >
            The Wedding Of
          </span>
          <h1
            className="text-[26px] leading-tight font-semibold uppercase tracking-[0.14em] text-[#5C261B] drop-shadow-[0_1px_2px_rgba(255,248,238,0.65)]"
            style={{ fontFamily: "'Cinzel', Georgia, serif" }}
          >
            {groomName}
            <span
              className="normal-case font-normal text-[34px] text-[#A66A38] mx-2 align-middle"
              style={{ fontFamily: "'Great Vibes', cursive" }}
            >
              &amp;
            </span>
            {brideName}
          </h1>
          <div className="mt-2 h-[1px] w-16 bg-gradient-to-r from-transparent via-[#A66A38]/70 to-transparent" />
        </div>

        {/* Layer 4: Subtle Scroll Cue */}
        <div
          ref={scrollHintRef}
          aria-hidden="true"
          className="gpu-layer pointer-events-none absolute bottom-5 left-0 right-0 z-30 flex flex-col items-center gap-1 text-[#7A3E2E]"
        >
          <span className="text-[10px] font-medium uppercase tracking-[0.28em]">
            Scroll to Enter
          </span>
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="animate-bounce"
          >
            <path d="M6 9l6 6 6-6" />
          </svg>
        </div>
      </div>
    </section>
  );
}
