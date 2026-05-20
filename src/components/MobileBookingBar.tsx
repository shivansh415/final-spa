'use client';

import { useState, useEffect, useRef } from 'react';

const WHATSAPP_LINK = 'https://wa.me/919755500377?text=Hi!%20I%27d%20like%20to%20book%20a%20spa%20session';

export default function MobileBookingBar() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Show after scrolling past the hero (100vh)
      const pastHero = window.scrollY > window.innerHeight;

      // Hide when near footer/contact section
      const docHeight = document.documentElement.scrollHeight;
      const nearBottom = window.scrollY + window.innerHeight > docHeight - 400;

      setShow(pastHero && !nearBottom);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div
      className={`fixed top-14 left-0 right-0 z-40 transition-transform duration-300 md:hidden ${
        show ? 'translate-y-0' : '-translate-y-full'
      }`}
    >
      <a
        href={WHATSAPP_LINK}
        target="_blank"
        rel="noopener noreferrer"
        className="flex h-11 items-center justify-center gap-2 bg-gradient-to-r from-[#C9A96E] to-[#A07850] text-[13px] font-bold tracking-wide text-white active:scale-[0.98] transition-transform"
        aria-label="Book your spa experience"
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>
        Book Your Spa Experience →
      </a>
    </div>
  );
}
