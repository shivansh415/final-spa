'use client';

import { useState, useEffect, useCallback } from 'react';
import Link from 'next/link';
import Image from 'next/image';

const WHATSAPP_LINK = 'https://wa.me/919755500377?text=Hi!%20I%27d%20like%20to%20book%20a%20spa%20session';
const PHONE_NUMBER = '+919755500377';
const PHONE_DISPLAY = '+91-97555-00377';

const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/services', label: 'Services' },
  { href: '/about', label: 'About' },
  { href: '/gallery', label: 'Gallery' },
  { href: '/contact', label: 'Contact' },
];

export default function Header() {
  const [showAnnouncement, setShowAnnouncement] = useState(true);
  const [scrolled, setScrolled] = useState(false);
  const [activeLink, setActiveLink] = useState('/');

  const handleScroll = useCallback(() => {
    setScrolled(window.scrollY > 10);
  }, []);

  useEffect(() => {
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [handleScroll]);

  useEffect(() => {
    setActiveLink(window.location.pathname);
  }, []);

  return (
    <header className="relative z-50">
      {/* ═══════ MOBILE TOP BAR (app-like) ═══════ */}
      <nav
        className="fixed top-0 left-0 right-0 z-[1000] flex items-center justify-between px-4 md:hidden"
        style={{
          height: '56px',
          backgroundColor: 'rgba(250, 246, 240, 0.92)',
          backdropFilter: 'blur(20px) saturate(180%)',
          WebkitBackdropFilter: 'blur(20px) saturate(180%)',
          borderBottom: '1px solid rgba(201,168,76,0.15)',
        }}
        aria-label="Mobile top navigation"
      >
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2" aria-label="Spa Vibes – Home">
          <Image
            src="/images/logo.png"
            alt="Spa Vibes Logo"
            width={32}
            height={32}
            className="h-8 w-8 object-contain"
            priority
          />
          <span
            className="text-lg font-bold tracking-tight text-[#C9A96E]"
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
          >
            Spa Vibes
          </span>
        </Link>

        {/* Phone number — tappable tel: link */}
        <a
          href={`tel:${PHONE_NUMBER}`}
          className="flex items-center gap-1.5 text-[12px] font-medium text-[#6B5C48] transition-colors active:text-[#C9A96E]"
          aria-label={`Call us at ${PHONE_DISPLAY}`}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-3.5 w-3.5 text-[#C9A96E]"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
          </svg>
          <span>{PHONE_DISPLAY}</span>
        </a>
      </nav>

      {/* ═══════ DESKTOP HEADER (unchanged) ═══════ */}
      <div className="hidden md:block">
        {/* Announcement Bar */}
        {showAnnouncement && (
          <div className="relative bg-gradient-to-r from-[#2C2416] via-[#3D3222] to-[#2C2416] text-[#FAF6F0]">
            <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-2 text-xs sm:text-sm">
              {/* Left – Ratings */}
              <span className="flex items-center gap-1.5">
                <span className="text-[#C9A96E]" aria-hidden="true">★</span>
                <span>
                  <strong className="text-[#C9A96E]">4.6</strong> Rated&nbsp;·&nbsp;17+ Reviews
                </span>
              </span>

              {/* Right – Phone */}
              <a
                href={`tel:${PHONE_NUMBER}`}
                className="hidden items-center gap-1.5 transition-colors hover:text-[#C9A96E] sm:flex"
                aria-label={`Call us at ${PHONE_DISPLAY}`}
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                </svg>
                <span>{PHONE_DISPLAY}</span>
              </a>

              {/* Dismiss */}
              <button
                onClick={() => setShowAnnouncement(false)}
                className="ml-3 flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full text-[#FAF6F0]/60 transition-colors hover:bg-[#FAF6F0]/10 hover:text-[#FAF6F0]"
                aria-label="Dismiss announcement bar"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
                </svg>
              </button>
            </div>
          </div>
        )}

        {/* Main Navigation */}
        <nav
          className={`sticky top-0 z-50 w-full transition-shadow duration-300 ${
            scrolled ? 'shadow-[0_2px_20px_rgba(44,36,22,0.08)]' : 'shadow-none'
          } border-b border-[#E0D5C5]/60 bg-[#FAF6F0]/85 backdrop-blur-lg`}
          aria-label="Main navigation"
        >
          <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-2 sm:px-6 lg:px-8">
            {/* Brand Logo */}
            <Link href="/" className="group flex items-center gap-2" aria-label="Spa Vibes – Home">
              <Image
                src="/images/logo.png"
                alt="Spa Vibes Logo"
                width={48}
                height={48}
                className="h-10 w-10 sm:h-12 sm:w-12 object-contain transition-transform duration-300 group-hover:scale-105"
                priority
              />
              <span
                className="text-xl sm:text-2xl font-bold tracking-tight text-[#C9A96E]"
                style={{ fontFamily: "'Cormorant Garamond', serif" }}
              >
                Spa Vibes
              </span>
            </Link>

            {/* Desktop Links */}
            <ul className="hidden items-center gap-1 md:flex" role="list">
              {navLinks.map(({ href, label }) => {
                const isActive = activeLink === href;
                return (
                  <li key={href}>
                    <Link
                      href={href}
                      onClick={() => setActiveLink(href)}
                      className={`relative px-4 py-2 text-sm font-medium tracking-wide transition-colors duration-200 ${
                        isActive ? 'text-[#C9A96E]' : 'text-[#6B5C48] hover:text-[#C9A96E]'
                      }`}
                      aria-current={isActive ? 'page' : undefined}
                    >
                      {label}
                      <span
                        className={`absolute bottom-0 left-1/2 h-0.5 -translate-x-1/2 rounded-full bg-[#C9A96E] transition-all duration-300 ${isActive ? 'w-5' : 'w-0'}`}
                        aria-hidden="true"
                      />
                    </Link>
                  </li>
                );
              })}
            </ul>

            {/* Desktop CTA */}
            <a
              href={WHATSAPP_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden rounded-full bg-[#C9A96E] px-6 py-2.5 text-sm font-semibold tracking-wide text-white shadow-sm transition-all duration-300 hover:bg-[#A07850] hover:shadow-md active:scale-[0.97] md:inline-flex"
              aria-label="Book now on WhatsApp"
            >
              Book Now
            </a>
          </div>
        </nav>
      </div>
    </header>
  );
}
