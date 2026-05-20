'use client';

import FadeUp from './FadeUp';

interface BookingMethod {
  emoji: string;
  title: string;
  subtitle: string;
  label: string;
  href: string;
  external?: boolean;
}

const bookingMethods: BookingMethod[] = [
  {
    emoji: "📞",
    title: "Call Now",
    subtitle: "Speak with our team",
    label: "Call Spa Vibes Indore",
    href: "tel:+919755500377",
    external: true,
  },
  {
    emoji: "💬",
    title: "WhatsApp",
    subtitle: "Quick booking via chat",
    label: "Book via WhatsApp",
    href: "https://wa.me/919755500377?text=Hi!%20I%27d%20like%20to%20book%20a%20spa%20session",
    external: true,
  },
  {
    emoji: "📅",
    title: "Book Online",
    subtitle: "Schedule at your convenience",
    label: "Book online at Spa Vibes Indore",
    href: "/contact",
  },
];

const trustChips = [
  "Free Cancellation",
  "Trained & Certified",
  "100% Hygienic",
];

export default function BookingCTA() {
  return (
    <section
      aria-labelledby="booking-cta-heading"
      className="booking-cta-section relative overflow-hidden py-16 sm:py-20 md:py-28"
      style={{
        background:
          "linear-gradient(135deg, #EDE0CC 0%, #F5EDE0 50%, #EDE0CC 100%)",
      }}
    >
      <div
        className="absolute top-0 left-0 h-1 w-full"
        style={{
          background:
            "linear-gradient(90deg, transparent, #C9A96E, transparent)",
        }}
        aria-hidden="true"
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <FadeUp>
          <div className="mx-auto mb-10 sm:mb-14 max-w-3xl text-center md:mb-16">
            <span
              className="mb-4 inline-block text-sm font-medium tracking-[0.2em] uppercase"
              style={{ color: "#C9A96E" }}
            >
              ✦ Book Your Experience
            </span>

            <h2
              id="booking-cta-heading"
              className="mt-3 text-3xl font-semibold leading-tight tracking-tight sm:text-4xl lg:text-5xl"
              style={{
                color: "#2C2416",
                fontFamily: "'Cormorant Garamond', serif",
              }}
            >
              Ready to Experience Pure&nbsp;Bliss?
            </h2>

            <p
              className="mx-auto mt-5 max-w-2xl text-sm sm:text-base leading-relaxed sm:text-lg"
              style={{ color: "#6B5C48" }}
            >
              Book your session today and let our expert therapists transport you
              to a world of relaxation. Your journey to rejuvenation begins here.
            </p>
          </div>
        </FadeUp>

        {/* ── Desktop Booking Methods (hidden on mobile) ── */}
        <FadeUp delay={0.2}>
          <div className="hidden sm:grid mx-auto max-w-4xl grid-cols-3 gap-8">
            {bookingMethods.map((method) => {
              const cardContent = (
                <div
                  className="booking-method-card flex flex-col items-center rounded-2xl p-6 sm:p-8 text-center shadow-md transition-all duration-300 ease-out hover:translate-y-[-4px] hover:shadow-[0_12px_32px_rgba(44,36,22,0.12)] sm:p-10"
                  style={{ backgroundColor: "#FAF6F0" }}
                >
                  <span
                    className="mb-3 sm:mb-4 text-3xl sm:text-5xl"
                    role="img"
                    aria-hidden="true"
                  >
                    {method.emoji}
                  </span>

                  <h3
                    className="text-lg sm:text-xl font-semibold"
                    style={{
                      color: "#2C2416",
                      fontFamily: "'Cormorant Garamond', serif",
                    }}
                  >
                    {method.title}
                  </h3>

                  <p
                    className="mt-2 text-xs sm:text-sm leading-relaxed"
                    style={{ color: "#6B5C48" }}
                  >
                    {method.subtitle}
                  </p>

                  <span
                    className="mt-5 sm:mt-6 inline-flex items-center rounded-full px-5 sm:px-6 py-2.5 text-xs font-semibold tracking-wide uppercase transition-all duration-200 hover:bg-[#A07850]"
                    style={{
                      backgroundColor: "#C9A96E",
                      color: "#FAF6F0",
                    }}
                  >
                    {method.title}
                  </span>
                </div>
              );

              return (
                <a
                  key={method.title}
                  href={method.href}
                  aria-label={method.label}
                  target={method.href.startsWith("http") ? "_blank" : undefined}
                  rel={
                    method.href.startsWith("http")
                      ? "noopener noreferrer"
                      : undefined
                  }
                  className="block"
                >
                  {cardContent}
                </a>
              );
            })}
          </div>
        </FadeUp>

        {/* ── Mobile Booking Methods (row layout, hidden on sm+) ── */}
        <FadeUp delay={0.2}>
          <div className="sm:hidden mx-4 rounded-2xl overflow-hidden shadow-md" style={{ backgroundColor: '#FAF6F0' }}>
            {bookingMethods.map((method, i) => (
              <a
                key={method.title}
                href={method.href}
                aria-label={method.label}
                target={method.href.startsWith("http") ? "_blank" : undefined}
                rel={
                  method.href.startsWith("http")
                    ? "noopener noreferrer"
                    : undefined
                }
                className="flex items-center gap-3 px-4 py-4 transition-colors active:bg-[#EDE0CC]/50"
                style={{
                  borderBottom: i < bookingMethods.length - 1 ? '1px solid #E0D5C5' : 'none',
                  minHeight: '72px',
                }}
              >
                {/* Icon circle */}
                <div
                  className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full text-xl"
                  style={{ backgroundColor: 'rgba(201,169,110,0.15)' }}
                >
                  {method.emoji}
                </div>

                {/* Text */}
                <div className="flex-1 min-w-0">
                  <p
                    className="text-[15px] font-bold"
                    style={{ color: '#2C2416' }}
                  >
                    {method.title}
                  </p>
                  <p
                    className="text-[13px] mt-0.5"
                    style={{ color: '#6B5C48' }}
                  >
                    {method.subtitle}
                  </p>
                </div>

                {/* Chevron */}
                <span
                  className="flex-shrink-0 text-xl font-light"
                  style={{ color: '#C9A96E' }}
                  aria-hidden="true"
                >
                  ›
                </span>
              </a>
            ))}
          </div>
        </FadeUp>

        {/* Trust Chips */}
        <div
          className="mx-auto mt-10 flex max-w-3xl flex-wrap items-center justify-center gap-2 sm:gap-4"
          role="list"
          aria-label="Our guarantees"
        >
          {trustChips.map((chip) => (
            <span
              key={chip}
              role="listitem"
              className="inline-flex items-center gap-1.5 rounded-full px-3 sm:px-4 py-1.5 sm:py-2 text-xs font-medium tracking-wide sm:text-sm"
              style={{
                backgroundColor: "rgba(250, 246, 240, 0.8)",
                color: "#6B5C48",
                border: "1px solid #E0D5C5",
              }}
            >
              <span style={{ color: "#7A9E87" }} aria-hidden="true">
                ✔
              </span>
              {chip}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
