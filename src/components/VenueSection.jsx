import React, { useEffect, useRef } from 'react';
import { gsap, ScrollTrigger } from '../lib/gsapSetup';
import venueImg from '../assets/venue.webp';
import buttonImg from '../assets/button.webp';
import VenueMiniMap from './VenueMiniMap';

/**
 * Phase 4: Venue Gate Reverse-Zoom Reveal + Venue Details & Mini Map
 * - Starts invisible & zoomed into the gate doorway (scale 7.5, autoAlpha 0)
 * - As the user scrolls, backs out through the arched doorway (scale 7.5 -> 1)
 *   and settles at the top of the viewport, then reveals the venue name,
 *   address, and interactive Jaipur mini-map below.
 */
export default function VenueSection({
  isDesktop,
  venueName = 'Rambagh Palace',
  venueSubtitle = 'Jaipur, Rajasthan',
  venueAddress = 'Bhawani Singh Road, Rambagh, Jaipur, Rajasthan 302005',
  mapUrl = 'https://maps.google.com/?q=Rambagh+Palace+Jaipur',
  mapEmbedUrl = 'https://maps.google.com/maps?q=Rambagh+Palace+Jaipur&t=&z=15&ie=UTF8&iwloc=&output=embed',
}) {
  const trackRef = useRef(null);
  const gateLayerRef = useRef(null);
  const venueNameRef = useRef(null);
  const addressRef = useRef(null);
  const mapRef = useRef(null);
  const buttonRef = useRef(null);

  useEffect(() => {
    const track = trackRef.current;
    const gateLayer = gateLayerRef.current;
    const venueNameEl = venueNameRef.current;
    const addressEl = addressRef.current;
    const mapEl = mapRef.current;
    const buttonEl = buttonRef.current;
    if (!track || !gateLayer) return;

    const scroller = isDesktop
      ? document.getElementById('mockup-scroll-container') || window
      : window;

    const ctx = gsap.context(() => {
      // Start zoomed inside the transparent gate doorway & hidden
      gsap.set(gateLayer, {
        scale: 5.2,
        autoAlpha: 0,
        transformOrigin: '50% 78%',
        force3D: true,
      });

      const staggeredItems = [
        { el: venueNameEl, start: 0.38, y: 18, scale: 1 },
        { el: addressEl, start: 0.45, y: 18, scale: 1 },
        { el: mapEl, start: 0.52, y: 20, scale: 0.96 },
        { el: buttonEl, start: 0.59, y: 18, scale: 0.94 },
      ];

      staggeredItems.forEach(({ el, y, scale }) => {
        if (!el) return;
        gsap.set(el, { y, scale, autoAlpha: 0, force3D: true });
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

      // Fade in immediately as the sticky stage pins at top:0 (no blank gap)
      tl.to(
        gateLayer,
        {
          autoAlpha: 1,
          duration: 0.16,
          ease: 'power1.out',
          force3D: true,
        },
        0
      );

      // Zoom out smoothly from inside the gate door to upper resting state
      tl.to(
        gateLayer,
        {
          scale: 1,
          duration: 0.85,
          ease: 'power2.out',
          force3D: true,
        },
        0
      );

      // Sequentially reveal Venue Name -> Address -> Mini Map -> Direction Button
      staggeredItems.forEach(({ el, start }) => {
        if (!el) return;
        tl.to(
          el,
          {
            y: 0,
            scale: 1,
            autoAlpha: 1,
            duration: 0.13,
            ease: 'power2.out',
            force3D: true,
          },
          start
        );
      });
    }, trackRef);

    ScrollTrigger.refresh();

    return () => ctx.revert();
  }, [isDesktop]);

  return (
    <section
      ref={trackRef}
      aria-label="Wedding Venue"
      className="relative z-20 -mt-[55lvh] md:-mt-[470px] w-full h-[2050px] pointer-events-none"
    >
      {/* Sticky Viewport Stage (static lvh locks height when iOS Safari bar collapses) */}
      <div className="sticky top-0 w-full h-[100lvh] md:h-[852px] overflow-hidden flex flex-col items-center justify-start pt-8 md:pt-10 px-5">
        {/* Venue Gate Image */}
        <div
          ref={gateLayerRef}
          className="gpu-layer pointer-events-none relative w-[88%] max-w-[335px] flex items-center justify-center shrink-0"
        >
          {/* Deep interior shadow behind the upper balcony windows */}
          <div
            aria-hidden="true"
            className="absolute top-[28%] left-[12%] right-[12%] h-[21%] z-0 rounded-[4px]"
            style={{
              background:
                'linear-gradient(to bottom, rgba(24, 10, 6, 0.78) 0%, rgba(36, 16, 10, 0.58) 60%, rgba(48, 22, 14, 0.34) 100%)',
              boxShadow: 'inset 0 8px 18px rgba(16, 6, 4, 0.65)',
            }}
          />

          {/* Deep interior shadow behind the main arched gate doorway */}
          <div
            aria-hidden="true"
            className="absolute bottom-[3%] left-[36%] right-[36%] h-[46%] z-0 rounded-t-[46%]"
            style={{
              background:
                'radial-gradient(ellipse at 50% 62%, rgba(42, 18, 12, 0.38) 0%, rgba(24, 10, 6, 0.76) 78%, rgba(16, 6, 4, 0.88) 100%)',
              boxShadow: 'inset 0 12px 24px rgba(14, 5, 3, 0.72)',
            }}
          />

          <img
            src={venueImg}
            alt="Jaipur Wedding Venue Gate"
            loading="eager"
            decoding="sync"
            draggable={false}
            className="relative z-10 w-full h-auto object-contain select-none [filter:drop-shadow(0_20px_32px_rgba(58,20,14,0.38))_drop-shadow(0_6px_12px_rgba(42,14,10,0.24))]"
          />
        </div>

        {/* Venue Name, Address, Mini Map & Direction Button below the gate */}
        <div className="pointer-events-auto relative z-20 mt-3.5 w-full max-w-[335px] flex flex-col items-center text-center">
          {/* 1. Venue Name */}
          <div ref={venueNameRef} className="gpu-layer flex flex-col items-center">
            <span
              className="text-[9.5px] uppercase tracking-[0.34em] text-[#8B4D3B]/85"
              style={{ fontFamily: "'Cinzel', Georgia, serif" }}
            >
              The Royal Venue
            </span>

            <h2
              className="mt-1 text-[22px] font-semibold uppercase tracking-[0.14em] text-[#5C261B]"
              style={{ fontFamily: "'Cinzel', Georgia, serif" }}
            >
              {venueName}
            </h2>

            <p
              className="mt-0.5 text-[11px] uppercase tracking-[0.2em] text-[#9A6338]"
              style={{ fontFamily: "'Cinzel', Georgia, serif" }}
            >
              {venueSubtitle}
            </p>

            <div className="my-2.5 h-[1px] w-16 bg-gradient-to-r from-transparent via-[#A66A38]/65 to-transparent" />
          </div>

          {/* 2. Address */}
          <p
            ref={addressRef}
            className="gpu-layer text-[12px] leading-relaxed text-[#6E3B2B]/90 max-w-[270px]"
          >
            {venueAddress}
          </p>

          {/* 3. Interactive OpenStreetMap / Leaflet Mini Map */}
          <div ref={mapRef} className="gpu-layer w-full">
            <VenueMiniMap
              lat={26.8982}
              lng={75.8081}
              zoom={14}
              label="Palace Location"
              mapUrl={mapUrl}
            />
          </div>

          {/* 4. Royal Plaque Direction Button */}
          <div ref={buttonRef} className="gpu-layer mt-3">
            <a
              href={mapUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Get directions to ${venueName}`}
              className="group relative inline-flex w-[210px] aspect-[3.1/1] items-center justify-center transition-transform duration-200 hover:scale-[1.03] active:scale-95"
            >
              <img
                src={buttonImg}
                alt=""
                aria-hidden="true"
                loading="eager"
                decoding="sync"
                draggable={false}
                className="pointer-events-none absolute inset-0 h-full w-full object-contain select-none [filter:drop-shadow(0_8px_14px_rgba(48,20,10,0.3))]"
              />
              <span
                className="relative z-10 text-[12.5px] font-semibold uppercase tracking-[0.26em] text-[#F7E5C4] drop-shadow-[0_1px_2px_rgba(0,0,0,0.65)]"
                style={{ fontFamily: "'Cinzel', Georgia, serif" }}
              >
                Direction
              </span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
