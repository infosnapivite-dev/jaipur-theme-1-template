import React from 'react';
import OpeningHero from '../components/OpeningHero';
import CeremonyFrames from '../components/CeremonyFrames';
import VenueSection from '../components/VenueSection';
import GallerySection from '../components/GallerySection';
import ThankYouSection from '../components/ThankYouSection';

/**
 * Home Page strictly housed inside the mobile/iPhone mockup container.
 */
export default function Home({ isDesktop }) {
  return (
    <div className="gpu-layer relative w-full min-h-[100dvh] md:min-h-full bg-[#EAD6BC]">
      <OpeningHero isDesktop={isDesktop} />

      {/* Continuous seamless Jaipur sandstone canvas for Events & Venue */}
      <div
        className="relative w-full"
        style={{
          background:
            'linear-gradient(to bottom, #EAD6BC 0%, rgba(234, 214, 188, 0) 160px), radial-gradient(circle at 50% 22%, #F5E9D6 0%, #EAD6BC 55%, #DFC4A3 100%)',
        }}
      >
        {/* Minimal Indian embossed sandstone jaali pattern (feathered at top seam) */}
        <div
          aria-hidden="true"
          className="jaipur-emboss-pattern pointer-events-none absolute inset-0 z-0"
          style={{
            WebkitMaskImage:
              'linear-gradient(to bottom, transparent 0%, black 140px)',
            maskImage: 'linear-gradient(to bottom, transparent 0%, black 140px)',
          }}
        />

        <div className="relative z-10">
          <CeremonyFrames isDesktop={isDesktop} />
          <VenueSection isDesktop={isDesktop} />
          <GallerySection isDesktop={isDesktop} />
          <ThankYouSection isDesktop={isDesktop} />
        </div>
      </div>
    </div>
  );
}
