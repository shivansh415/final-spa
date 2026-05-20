'use client';

import { usePathname } from 'next/navigation';
import Link from 'next/link';

const WHATSAPP_LINK = 'https://wa.me/919755500377?text=Hi!%20I%27d%20like%20to%20book%20a%20spa%20session';

const navItems = [
  {
    href: '/',
    label: 'Home',
    icon: (active: boolean) => (
      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 24 24" fill={active ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>
    ),
  },
  {
    href: '/services',
    label: 'Treatments',
    icon: (active: boolean) => (
      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 24 24" fill={active ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="1.8"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
    ),
  },
  {
    href: '/gallery',
    label: 'Gallery',
    icon: (active: boolean) => (
      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 24 24" fill={active ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></svg>
    ),
  },
  {
    href: '/contact',
    label: 'Contact',
    icon: (active: boolean) => (
      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 24 24" fill={active ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
    ),
  },
];

export default function BottomNav() {
  const pathname = usePathname();

  return (
    <nav
      className="fixed bottom-0 left-0 right-0 z-50 border-t border-[#C9A96E]/20 bg-[#FAF6F0]/95 backdrop-blur-xl bottom-nav-safe md:hidden"
      aria-label="Mobile navigation"
    >
      <div className="mx-auto flex h-16 max-w-lg items-center justify-around px-2">
        {/* Home */}
        <Link
          href={navItems[0].href}
          className={`flex flex-col items-center gap-0.5 px-3 py-1 transition-all duration-200 active:scale-90 ${
            pathname === navItems[0].href ? 'text-[#C9A96E]' : 'text-[#6B5C48]/50'
          }`}
        >
          {navItems[0].icon(pathname === navItems[0].href)}
          <span className="text-[10px] font-medium">{navItems[0].label}</span>
        </Link>

        {/* Treatments */}
        <Link
          href={navItems[1].href}
          className={`flex flex-col items-center gap-0.5 px-3 py-1 transition-all duration-200 active:scale-90 ${
            pathname === navItems[1].href ? 'text-[#C9A96E]' : 'text-[#6B5C48]/50'
          }`}
        >
          {navItems[1].icon(pathname === navItems[1].href)}
          <span className="text-[10px] font-medium">{navItems[1].label}</span>
        </Link>

        {/* CENTER BOOK NOW BUTTON */}
        <a
          href={WHATSAPP_LINK}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-col items-center gap-0.5 transition-all duration-200 active:scale-90"
          aria-label="Book now on WhatsApp"
        >
          <span className="-mt-4 flex h-[52px] w-[52px] items-center justify-center rounded-full bg-[#C9A96E] text-white shadow-[0_4px_20px_rgba(201,169,110,0.4)]">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/>
              <line x1="16" y1="2" x2="16" y2="6"/>
              <line x1="8" y1="2" x2="8" y2="6"/>
              <line x1="3" y1="10" x2="21" y2="10"/>
            </svg>
          </span>
          <span className="text-[10px] font-medium text-[#C9A96E]">Book</span>
        </a>

        {/* Gallery */}
        <Link
          href={navItems[2].href}
          className={`flex flex-col items-center gap-0.5 px-3 py-1 transition-all duration-200 active:scale-90 ${
            pathname === navItems[2].href ? 'text-[#C9A96E]' : 'text-[#6B5C48]/50'
          }`}
        >
          {navItems[2].icon(pathname === navItems[2].href)}
          <span className="text-[10px] font-medium">{navItems[2].label}</span>
        </Link>

        {/* Contact */}
        <Link
          href={navItems[3].href}
          className={`flex flex-col items-center gap-0.5 px-3 py-1 transition-all duration-200 active:scale-90 ${
            pathname === navItems[3].href ? 'text-[#C9A96E]' : 'text-[#6B5C48]/50'
          }`}
        >
          {navItems[3].icon(pathname === navItems[3].href)}
          <span className="text-[10px] font-medium">{navItems[3].label}</span>
        </Link>
      </div>
    </nav>
  );
}
