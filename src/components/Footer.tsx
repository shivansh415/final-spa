import Link from 'next/link';
import Image from 'next/image';

const quickLinks = [
  { href: '/', label: 'Home' },
  { href: '/services', label: 'Services' },
  { href: '/about', label: 'About Us' },
  { href: '/gallery', label: 'Gallery' },
  { href: '/contact', label: 'Contact' },
  { href: '/contact#book', label: 'Book Now' },
];

const treatments = [
  { label: 'Swedish Massage', href: '/services' },
  { label: 'Deep Tissue', href: '/services' },
  { label: 'Couple Spa', href: '/services' },
  { label: 'Thai Massage', href: '/services' },
  { label: 'Aromatherapy', href: '/services' },
  { label: 'Hot Stone', href: '/services' },
  { label: 'Four-Hand', href: '/services' },
  { label: 'Balinese', href: '/services' },
];

export default function Footer() {
  return (
    <footer className="bg-[#2C2416] text-[#FAF6F0]" role="contentinfo">
      {/* ═══════════════════ Decorative top border ═══════════════════ */}
      <div
        className="h-px w-full bg-gradient-to-r from-transparent via-[#C9A96E]/50 to-transparent"
        aria-hidden="true"
      />

      {/* ═══════════════════ Main Footer Grid ═══════════════════ */}
      <div className="mx-auto max-w-7xl px-4 pb-12 pt-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-12">
          {/* ── Column 1: Brand ── */}
          <div className="sm:col-span-2 lg:col-span-1">
            {/* Logo */}
            <Link
              href="/"
              className="group inline-flex items-center gap-2.5"
              aria-label="Spa Vibes – Home"
            >
              {/* Logo image */}
              <Image
                src="/images/logo.png"
                alt="Spa Vibes"
                width={40}
                height={40}
                className="h-10 w-10 rounded-full object-contain transition-transform duration-300 group-hover:scale-110"
              />

              <span
                className="text-2xl font-bold tracking-tight text-[#C9A96E]"
                style={{ fontFamily: "'Cormorant Garamond', serif" }}
              >
                Spa Vibes
              </span>
            </Link>

            <p className="mt-4 max-w-xs text-sm leading-relaxed text-[#FAF6F0]/70">
              Indore&apos;s premier luxury day spa. Rejuvenate your body, mind, and
              soul in our serene sanctuary at Choithram Circle.
            </p>

            {/* Social icons */}
            <div className="mt-6 flex items-center gap-3">
              <a
                href="https://www.instagram.com/spavibesindore/?__d=11"
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#C9A96E]/30 text-[#C9A96E] transition-all duration-300 hover:border-[#C9A96E] hover:bg-[#C9A96E]/10 hover:scale-110"
                aria-label="Follow us on Instagram"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-[18px] w-[18px]"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                </svg>
              </a>

              <a
                href="https://www.facebook.com/people/Spa-Vibes/61574345188422/#"
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#C9A96E]/30 text-[#C9A96E] transition-all duration-300 hover:border-[#C9A96E] hover:bg-[#C9A96E]/10 hover:scale-110"
                aria-label="Follow us on Facebook"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-[18px] w-[18px]"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                </svg>
              </a>
            </div>
          </div>

          {/* ── Column 2: Quick Links ── */}
          <div>
            <h3
              className="text-sm font-semibold uppercase tracking-[0.2em] text-[#C9A96E]"
              style={{ fontFamily: "'Cormorant Garamond', serif" }}
            >
              Quick Links
            </h3>
            <div
              className="mt-2 mb-4 h-px w-8 bg-[#C9A96E]/40"
              aria-hidden="true"
            />
            <ul className="space-y-2.5" role="list">
              {quickLinks.map(({ href, label }) => (
                <li key={label}>
                  <Link
                    href={href}
                    className="group inline-flex items-center gap-2 text-sm text-[#FAF6F0]/70 transition-colors duration-200 hover:text-[#C9A96E]"
                  >
                    <span
                      className="inline-block h-1 w-1 rounded-full bg-[#C9A96E]/40 transition-all duration-200 group-hover:w-2 group-hover:bg-[#C9A96E]"
                      aria-hidden="true"
                    />
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* ── Column 3: Treatments ── */}
          <div>
            <h3
              className="text-sm font-semibold uppercase tracking-[0.2em] text-[#C9A96E]"
              style={{ fontFamily: "'Cormorant Garamond', serif" }}
            >
              Treatments
            </h3>
            <div
              className="mt-2 mb-4 h-px w-8 bg-[#C9A96E]/40"
              aria-hidden="true"
            />
            <ul className="space-y-2.5" role="list">
              {treatments.map(({ href, label }) => (
                <li key={label}>
                  <Link
                    href={href}
                    className="group inline-flex items-center gap-2 text-sm text-[#FAF6F0]/70 transition-colors duration-200 hover:text-[#C9A96E]"
                  >
                    <span
                      className="inline-block h-1 w-1 rounded-full bg-[#C9A96E]/40 transition-all duration-200 group-hover:w-2 group-hover:bg-[#C9A96E]"
                      aria-hidden="true"
                    />
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* ── Column 4: Contact / NAP ── */}
          <div>
            <h3
              className="text-sm font-semibold uppercase tracking-[0.2em] text-[#C9A96E]"
              style={{ fontFamily: "'Cormorant Garamond', serif" }}
            >
              Contact Us
            </h3>
            <div
              className="mt-2 mb-4 h-px w-8 bg-[#C9A96E]/40"
              aria-hidden="true"
            />

            <address className="space-y-4 not-italic">
              {/* Address */}
              <div className="flex gap-3">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="mt-0.5 h-4 w-4 flex-shrink-0 text-[#C9A96E]"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
                <a href="https://maps.app.goo.gl/EaMDqZwF3dMUYwPr7" target="_blank" rel="noopener noreferrer" className="text-sm leading-relaxed text-[#FAF6F0]/70 hover:text-[#C9A96E] transition-colors">
                  Ground Floor, Samiksh Landmark,
                  <br />
                  Choithram Circle, G-01, Pipliya Pala Main Rd,
                  <br />
                  Choithram Mandi, Indore MP 452012
                </a>
              </div>

              {/* Phone */}
              <div className="flex items-center gap-3">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-4 w-4 flex-shrink-0 text-[#C9A96E]"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                </svg>
                <a
                  href="tel:+919755500377"
                  className="text-sm text-[#FAF6F0]/70 transition-colors duration-200 hover:text-[#C9A96E]"
                  aria-label="Call us at +91 97555-00377"
                >
                  +91-97555-00377
                </a>
              </div>

              {/* Email */}
              <div className="flex items-center gap-3">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-4 w-4 flex-shrink-0 text-[#C9A96E]"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                  <polyline points="22,6 12,13 2,6" />
                </svg>
                <a
                  href="mailto:hello@spavibe.in"
                  className="text-sm text-[#FAF6F0]/70 transition-colors duration-200 hover:text-[#C9A96E]"
                  aria-label="Email us at hello@spavibe.in"
                >
                  hello@spavibe.in
                </a>
              </div>

              {/* Hours */}
              <div className="flex gap-3">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="mt-0.5 h-4 w-4 flex-shrink-0 text-[#C9A96E]"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <circle cx="12" cy="12" r="10" />
                  <polyline points="12 6 12 12 16 14" />
                </svg>
                <div className="text-sm leading-relaxed text-[#FAF6F0]/70">
                  <p>Mon – Sun: 10:30AM – 11:30PM</p>
                </div>
              </div>
            </address>
          </div>
        </div>
      </div>

      {/* ═══════════════════ Bottom Bar ═══════════════════ */}
      <div className="border-t border-[#FAF6F0]/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 py-6 sm:flex-row sm:px-6 lg:px-8">
          {/* Left: Copyright */}
          <p className="text-xs text-[#FAF6F0]/50">
            © 2024 Spa Vibes Indore. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
