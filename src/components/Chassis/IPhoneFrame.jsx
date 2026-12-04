import React, { useEffect } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';

/**
 * Desktop iPhone 15 Pro Chassis with subtle 3D mouse-tilt parallax.
 * On mobile (< 768px), CSS neutralizes the frame, buttons, notch, and 3D transform
 * so the app renders edge-to-edge in native fullscreen.
 */
export default function IPhoneFrame({ children }) {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { stiffness: 120, damping: 20, mass: 0.5 };
  const smoothX = useSpring(mouseX, springConfig);
  const smoothY = useSpring(mouseY, springConfig);

  // Subtle GPU-composited 3D tilt (±3.5deg)
  const rotateY = useTransform(smoothX, [-1, 1], [-3.5, 3.5]);
  const rotateX = useTransform(smoothY, [-1, 1], [3.5, -3.5]);

  useEffect(() => {
    const handleMouseMove = (e) => {
      const { innerWidth, innerHeight } = window;
      if (!innerWidth || !innerHeight) return;
      const nx = (e.clientX / innerWidth) * 2 - 1;
      const ny = (e.clientY / innerHeight) * 2 - 1;
      mouseX.set(nx);
      mouseY.set(ny);
    };

    const handleMouseLeave = () => {
      mouseX.set(0);
      mouseY.set(0);
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [mouseX, mouseY]);

  return (
    <motion.div
      className="iphone-wrapper gpu-layer"
      style={{
        rotateX,
        rotateY,
        transformStyle: 'preserve-3d',
        willChange: 'transform',
      }}
    >
      {/* Physical Hardware Buttons (Left Edge) */}
      <div className="btn-hardware btn-action" title="Action Button" />
      <div className="btn-hardware btn-vol-up" title="Volume Up" />
      <div className="btn-hardware btn-vol-down" title="Volume Down" />

      {/* Physical Hardware Buttons (Right Edge) */}
      <div className="btn-hardware btn-power" title="Side Power Button" />
      <div className="btn-hardware btn-camera-control" title="Camera Control" />

      {/* Main iPhone Device Chassis */}
      <div className="iphone-device-frame">
        {/* Dynamic Island (Pill Notch) */}
        <div className="iphone-notch" aria-hidden="true">
          <div className="notch-lens" />
          <div className="notch-sensor" />
        </div>

        {/* Inner App Container Viewport */}
        <div className="inner-app-container">{children}</div>
      </div>
    </motion.div>
  );
}
