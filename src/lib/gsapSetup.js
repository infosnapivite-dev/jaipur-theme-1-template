import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MotionPathPlugin } from 'gsap/MotionPathPlugin';
import Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger, MotionPathPlugin);

// Enforce GPU-composited 3D transforms and eliminate lag smoothing globally
gsap.defaults({ force3D: true });
gsap.ticker.lagSmoothing(0);

/**
 * Initializes Lenis smooth scroll and synchronizes it with GSAP ScrollTrigger.
 * On desktop (>= 768px), targets #mockup-scroll-container; on mobile (< 768px), targets window.
 * Returns a cleanup function that tears down Lenis, ScrollTrigger bindings, and the ticker callback.
 */
export function initSmoothScroll(isDesktop) {
  const scrollerEl = isDesktop
    ? document.getElementById('mockup-scroll-container')
    : null;

  const scrollerTarget = isDesktop && scrollerEl ? scrollerEl : window;

  ScrollTrigger.defaults({
    scroller: scrollerTarget,
  });

  const lenis = new Lenis(
    isDesktop && scrollerEl
      ? {
          wrapper: scrollerEl,
          content: scrollerEl.firstElementChild || scrollerEl,
          smoothWheel: true,
          syncTouch: true,
        }
      : {
          smoothWheel: true,
          syncTouch: false,
        }
  );

  const onScroll = () => ScrollTrigger.update();
  lenis.on('scroll', onScroll);

  const tick = (time) => {
    lenis.raf(time * 1000);
  };
  gsap.ticker.add(tick);

  ScrollTrigger.refresh();

  return () => {
    gsap.ticker.remove(tick);
    lenis.off('scroll', onScroll);
    lenis.destroy();
  };
}

export { gsap, ScrollTrigger, MotionPathPlugin };
