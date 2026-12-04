import React, { useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import IPhoneFrame from './components/Chassis/IPhoneFrame';
import Home from './pages/Home';
import { initSmoothScroll } from './lib/gsapSetup';
import './styles/iphone-mockup.css';

const DESKTOP_QUERY = '(min-width: 768px)';

export default function App() {
  const [isDesktop, setIsDesktop] = useState(() =>
    typeof window !== 'undefined' ? window.matchMedia(DESKTOP_QUERY).matches : false
  );

  useEffect(() => {
    const media = window.matchMedia(DESKTOP_QUERY);
    const handleChange = (e) => setIsDesktop(e.matches);

    setIsDesktop(media.matches);
    media.addEventListener('change', handleChange);
    return () => media.removeEventListener('change', handleChange);
  }, []);

  useEffect(() => {
    const cleanup = initSmoothScroll(isDesktop);
    return cleanup;
  }, [isDesktop]);

  return (
    <MotionConfig reducedMotion="user">
      <div className="desktop-viewport-container">
        <IPhoneFrame>
          <main id="mockup-scroll-container" className="inner-app-scroll bg-[#EAD6BC]">
            <Home isDesktop={isDesktop} />
          </main>
        </IPhoneFrame>
      </div>
    </MotionConfig>
  );
}
