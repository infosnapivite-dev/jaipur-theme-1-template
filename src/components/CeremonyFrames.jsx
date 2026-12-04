import React, { useEffect, useRef } from 'react';
import { gsap, ScrollTrigger } from '../lib/gsapSetup';
import haldiFrame from '../assets/haldi-frame.webp';
import mehandiFrame from '../assets/mehandi-frame.webp';
import sangeetFrame from '../assets/sangeet-frame.webp';
import pherasFrame from '../assets/pheras-frame.webp';
import haldiLogo from '../assets/haldi logo.png';
import mehandiLogo from '../assets/mehandi logo.webp';
import sangeetLogo from '../assets/sangeet logo.png';
import pherasLogo from '../assets/pheras logo.png';

const CEREMONIES = [
  {
    id: 'haldi',
    name: 'Haldi',
    date: '14th December 2026',
    time: '11:00 AM Onwards',
    image: haldiFrame,
    logo: haldiLogo,
    alt: 'Haldi Ceremony Arch Frame',
    logoAlt: 'Haldi Ceremony Illustration',
    auraColor: 'rgba(218, 165, 58, 0.28)',
    embossColor: '#EBD7B7',
    embossShadow: '0 1px 2px rgba(84, 52, 18, 0.38), 0 -1px 0 rgba(255, 245, 224, 0.35)',
    dividerColor: 'rgba(235, 215, 183, 0.55)',
    // Unique animation 1: Royal Arch Rise & Bloom
    from: { y: 90, x: 0, rotation: 0, scale: 0.84, autoAlpha: 0 },
  },
  {
    id: 'mehandi',
    name: 'Mehendi',
    date: '14th December 2026',
    time: '4:00 PM Onwards',
    image: mehandiFrame,
    logo: mehandiLogo,
    alt: 'Mehendi Ceremony Arch Frame',
    logoAlt: 'Mehendi Ceremony Illustration',
    auraColor: 'rgba(116, 134, 108, 0.28)',
    logoSizeClass: 'w-[50%] h-[27%]',
    embossColor: '#D6DED0',
    embossShadow: '0 1px 2px rgba(48, 56, 38, 0.42), 0 -1px 0 rgba(238, 245, 232, 0.32)',
    dividerColor: 'rgba(214, 222, 208, 0.55)',
    // Unique animation 2: Left-Side Silk Glide & Tilt
    from: { x: -110, y: 35, rotation: -6, scale: 0.88, autoAlpha: 0 },
  },
  {
    id: 'sangeet',
    name: 'Sangeet',
    date: '15th December 2026',
    time: '7:30 PM Onwards',
    image: sangeetFrame,
    logo: sangeetLogo,
    alt: 'Sangeet Ceremony Arch Frame',
    logoAlt: 'Sangeet Ceremony Illustration',
    auraColor: 'rgba(98, 66, 132, 0.28)',
    embossColor: '#C4B0DB',
    embossShadow: '0 1px 2px rgba(24, 12, 40, 0.6), 0 -1px 0 rgba(230, 218, 248, 0.24)',
    dividerColor: 'rgba(196, 176, 219, 0.5)',
    // Unique animation 3: Right-Side Rhythmic Swing
    from: { x: 110, y: 35, rotation: 6, scale: 0.88, autoAlpha: 0 },
  },
  {
    id: 'pheras',
    name: 'Pheras',
    date: '16th December 2026',
    time: '10:00 AM Onwards',
    image: pherasFrame,
    logo: pherasLogo,
    alt: 'Pheras Ceremony Arch Frame',
    logoAlt: 'Pheras Ceremony Illustration',
    auraColor: 'rgba(156, 56, 56, 0.28)',
    embossColor: '#E5B8B3',
    embossShadow: '0 1px 2px rgba(56, 16, 16, 0.55), 0 -1px 0 rgba(255, 226, 222, 0.28)',
    dividerColor: 'rgba(229, 184, 179, 0.5)',
    // Unique animation 4: Grand Royal Zoom-Settle
    from: { y: -45, x: 0, rotation: 0, scale: 1.18, autoAlpha: 0 },
  },
];

/**
 * Phase 3: Four Ceremony Arch Frames (Haldi, Mehendi, Sangeet, Pheras)
 * Each frame enters sequentially with its own GPU-composited GSAP ScrollTrigger
 * animation (x, y, scale, rotation, autoAlpha; force3D: true).
 */
export default function CeremonyFrames({ isDesktop }) {
  const containerRef = useRef(null);
  const cardRefs = useRef([]);
  const auraRefs = useRef([]);
  const logoRefs = useRef([]);
  const textRefs = useRef([]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const scroller = isDesktop
      ? document.getElementById('mockup-scroll-container') || window
      : window;

    const ctx = gsap.context(() => {
      CEREMONIES.forEach((ceremony, index) => {
        const card = cardRefs.current[index];
        const aura = auraRefs.current[index];
        const logo = logoRefs.current[index];
        const text = textRefs.current[index];
        if (!card) return;

        // Lock initial GPU state before scroll trigger binds
        gsap.set(card, {
          ...ceremony.from,
          transformOrigin: '50% 50%',
          force3D: true,
        });

        if (aura) {
          gsap.set(aura, {
            scale: 0.72,
            autoAlpha: 0,
            force3D: true,
          });
        }

        if (logo) {
          gsap.set(logo, {
            y: 12,
            scale: 0.86,
            autoAlpha: 0,
            force3D: true,
          });
        }

        if (text) {
          gsap.set(text, {
            y: 14,
            autoAlpha: 0,
            force3D: true,
          });
        }

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: card.parentElement,
            scroller,
            start: 'top 88%',
            end: 'center 56%',
            scrub: 1.1,
            invalidateOnRefresh: true,
          },
        });

        tl.to(
          card,
          {
            x: 0,
            y: 0,
            rotation: 0,
            scale: 1,
            autoAlpha: 1,
            duration: 1,
            ease: 'power3.out',
            force3D: true,
          },
          0
        );

        if (aura) {
          tl.to(
            aura,
            {
              scale: 1.05,
              autoAlpha: 1,
              duration: 0.9,
              ease: 'power2.out',
              force3D: true,
            },
            0.1
          );
        }

        if (logo) {
          tl.to(
            logo,
            {
              y: 0,
              scale: 1,
              autoAlpha: 1,
              duration: 0.75,
              ease: 'power2.out',
              force3D: true,
            },
            0.25
          );
        }

        if (text) {
          tl.to(
            text,
            {
              y: 0,
              autoAlpha: 1,
              duration: 0.7,
              ease: 'power2.out',
              force3D: true,
            },
            0.35
          );
        }
      });
    }, containerRef);

    ScrollTrigger.refresh();

    return () => ctx.revert();
  }, [isDesktop]);

  return (
    <section
      ref={containerRef}
      aria-label="Wedding Ceremonies"
      className="relative w-full overflow-x-clip pt-10 pb-2 px-5 flex flex-col gap-8"
    >
      {CEREMONIES.map((ceremony, index) => (
        <article
          key={ceremony.id}
          className="relative w-full py-2 flex flex-col items-center justify-center"
        >
          {/* Ambient Glow Aura behind the arch */}
          <div
            ref={(el) => {
              auraRefs.current[index] = el;
            }}
            aria-hidden="true"
            className="gpu-layer pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[82%] max-w-[320px] aspect-[4/5] rounded-full blur-3xl"
            style={{ backgroundColor: ceremony.auraColor }}
          />

          {/* Arch Frame Image (locked aspect ratio, eager load) */}
          <div
            ref={(el) => {
              cardRefs.current[index] = el;
            }}
            className="gpu-layer relative z-10 w-[86%] max-w-[330px] aspect-[4/5] flex items-center justify-center"
          >
            <img
              src={ceremony.image}
              alt={ceremony.alt}
              loading="eager"
              decoding="sync"
              draggable={false}
              className="w-full h-full object-contain select-none [filter:drop-shadow(0_16px_24px_rgba(52,24,10,0.28))_drop-shadow(0_4px_8px_rgba(38,16,6,0.18))]"
            />

            {/* Ceremony Logo Illustration centered in the top arch blank space */}
            <div
              ref={(el) => {
                logoRefs.current[index] = el;
              }}
              className={`gpu-layer pointer-events-none absolute top-[15%] inset-x-0 mx-auto z-20 ${
                ceremony.logoSizeClass || 'w-[62%] h-[33%]'
              } flex items-center justify-center`}
            >
              <img
                src={ceremony.logo}
                alt={ceremony.logoAlt}
                loading="eager"
                decoding="sync"
                draggable={false}
                className="w-full h-full object-contain select-none drop-shadow-[0_4px_10px_rgba(40,18,8,0.18)]"
              />
            </div>

            {/* Embossed Event Name, Date & Time inside the lower arch */}
            <div
              ref={(el) => {
                textRefs.current[index] = el;
              }}
              className="gpu-layer pointer-events-none absolute top-[52%] bottom-[11%] inset-x-0 mx-auto z-20 w-[74%] flex flex-col items-center justify-center text-center px-3"
              style={{
                color: ceremony.embossColor,
                textShadow: ceremony.embossShadow,
                fontFamily: "'Cinzel', Georgia, serif",
              }}
            >
              <h3 className="text-[26px] font-bold uppercase tracking-[0.2em] leading-none">
                {ceremony.name}
              </h3>

              <div
                className="my-3 h-[1px] w-16"
                style={{
                  background: `linear-gradient(to right, transparent, ${ceremony.dividerColor}, transparent)`,
                }}
              />

              <p className="text-[13px] font-semibold uppercase tracking-[0.16em] leading-snug">
                {ceremony.date}
              </p>
              <p className="mt-1.5 text-[11px] font-medium uppercase tracking-[0.2em] opacity-90">
                {ceremony.time}
              </p>
            </div>
          </div>
        </article>
      ))}
    </section>
  );
}
