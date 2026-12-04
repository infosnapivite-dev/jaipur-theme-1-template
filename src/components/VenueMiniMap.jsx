import React, { useEffect, useRef } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import mapFrameImg from '../assets/map frame.webp';

/**
 * Interactive OpenStreetMap / Leaflet Mini Map housed inside map frame.webp:
 * - Wrapper locked to map frame.webp aspect ratio (1.85:1) so the inner cutout
 *   and gold frame stay aligned on all screen sizes.
 * - Floating "Palace Location" pill (top-left) & working + / - zoom controls (top-right)
 *   positioned cleanly inside the frame's inner opening.
 * - Frame overlay enforces pointer-events: none so map pan/zoom works seamlessly.
 */
export default function VenueMiniMap({
  lat = 26.8982,
  lng = 75.8081,
  zoom = 14,
  label = 'Palace Location',
  mapUrl = 'https://maps.google.com/?q=Rambagh+Palace+Jaipur',
}) {
  const mapContainerRef = useRef(null);
  const mapInstanceRef = useRef(null);

  useEffect(() => {
    const container = mapContainerRef.current;
    if (!container || mapInstanceRef.current) return;

    const map = L.map(container, {
      center: [lat, lng],
      zoom,
      zoomControl: false,
      scrollWheelZoom: false,
      dragging: true,
      touchZoom: true,
      doubleClickZoom: true,
      boxZoom: false,
      attributionControl: true,
    });

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; OpenStreetMap',
      maxZoom: 19,
    }).addTo(map);

    const pinIcon = L.divIcon({
      className: 'jaipur-map-pin',
      html: `<div style="display:flex;align-items:center;justify-content:center;filter:drop-shadow(0 4px 6px rgba(0,0,0,0.32));">
        <svg width="28" height="36" viewBox="0 0 24 30" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M12 0C5.373 0 0 5.373 0 12c0 8.25 12 18 12 18s12-9.75 12-18C24 5.373 18.627 0 12 0z" fill="#7CB342"/>
          <circle cx="12" cy="11.5" r="4.5" fill="#FFFFFF"/>
        </svg>
      </div>`,
      iconSize: [28, 36],
      iconAnchor: [14, 36],
    });

    L.marker([lat, lng], { icon: pinIcon }).addTo(map);
    mapInstanceRef.current = map;

    const resizeTimer = setTimeout(() => {
      map.invalidateSize();
    }, 250);

    return () => {
      clearTimeout(resizeTimer);
      map.remove();
      mapInstanceRef.current = null;
    };
  }, [lat, lng, zoom]);

  const handleZoomIn = (e) => {
    e.stopPropagation();
    mapInstanceRef.current?.zoomIn();
  };

  const handleZoomOut = (e) => {
    e.stopPropagation();
    mapInstanceRef.current?.zoomOut();
  };

  return (
    <div className="relative mt-3 w-full aspect-[1.85/1]">
      {/* Inner Map Viewport aligned to the frame's transparent cutout */}
      <div className="absolute top-[16.5%] bottom-[16.5%] left-[6%] right-[6%] overflow-hidden bg-[#EFE1CA]">
        <div
          ref={mapContainerRef}
          className="h-full w-full z-0"
          style={{ touchAction: 'pan-x pan-y' }}
        />

        {/* Top-Left Floating Location Pill */}
        <a
          href={mapUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="absolute top-2 left-2 z-[400] inline-flex items-center gap-1.5 rounded-full bg-white/95 px-2.5 py-1 text-[10px] font-medium text-[#3B2A24] shadow-md backdrop-blur-sm transition-transform active:scale-95"
        >
          <span className="h-2 w-2 rounded-full bg-[#C98A84]" />
          <span>{label}</span>
        </a>

        {/* Top-Right Custom + / - Zoom Controls */}
        <div className="absolute top-2 right-2 z-[400] flex flex-col overflow-hidden rounded-md bg-white/95 shadow-md border border-black/10">
          <button
            type="button"
            onClick={handleZoomIn}
            aria-label="Zoom in map"
            className="flex h-6 w-6 items-center justify-center text-[14px] font-semibold text-[#333] hover:bg-neutral-100 active:bg-neutral-200 border-b border-black/10"
          >
            +
          </button>
          <button
            type="button"
            onClick={handleZoomOut}
            aria-label="Zoom out map"
            className="flex h-6 w-6 items-center justify-center text-[14px] font-semibold text-[#333] hover:bg-neutral-100 active:bg-neutral-200"
          >
            &minus;
          </button>
        </div>
      </div>

      {/* Beveled Gold Map Frame Overlay (pointer-events: none) */}
      <img
        src={mapFrameImg}
        alt=""
        aria-hidden="true"
        loading="eager"
        decoding="sync"
        draggable={false}
        className="pointer-events-none absolute inset-0 z-[450] h-full w-full object-contain select-none [filter:drop-shadow(0_10px_18px_rgba(52,24,10,0.28))_drop-shadow(0_3px_6px_rgba(38,16,6,0.18))]"
      />
    </div>
  );
}
