'use client';

import Image from 'next/image';
import Link from 'next/link';
import FadeUp from './FadeUp';

const stats = [
  { icon: '⭐', value: '4.6 ★', label: 'Google Rating' },
  { icon: '😊', value: '70+', label: 'Happy Clients' },
] as const;

export default function Hero() {
  return (
    <section
      aria-label="Hero — Welcome to Spa Vibes Indore"
      className="relative"
      style={{ backgroundColor: '#FAF6F0' }}
    >
      {/* ═══════ MOBILE HERO (full-bleed immersive) ═══════ */}
      <div className="relative flex min-h-[100svh] flex-col justify-end md:hidden">
        {/* Background image */}
        <Image
          src="/images/hero-portrait.png"
          alt="A man enjoying a relaxing back massage from a professional therapist at Spa Vibes Indore"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        {/* Dark overlay */}
        <div
          className="absolute inset-0 z-[1]"
          style={{
            background:
              'linear-gradient(to bottom, rgba(0,0,0,0.05) 0%, rgba(0,0,0,0.25) 40%, rgba(0,0,0,0.78) 100%)',
          }}
          aria-hidden="true"
        />

        {/* Content at bottom */}
        <FadeUp className="relative z-[2] px-5 pb-28">
          {/* Badge */}
          <span className="mb-3 inline-block rounded-full border border-[#C9A96E]/40 px-3 py-1 text-[10px] font-medium uppercase tracking-[3px] text-[#C9A96E]">
            ✦ Indore&apos;s #1 Luxury Spa
          </span>

          {/* Headline */}
          <h1
            className="text-[38px] font-light leading-[1.12] tracking-tight text-white"
            style={{ fontFamily: "'Cormorant Garamond', 'Georgia', serif" }}
          >
            Rediscover Your{' '}
            <span className="italic text-[#E8D5B0]">Inner Peace</span>
            {' '}&amp; Radiance
          </h1>

          {/* Subtext */}
          <p className="mt-2.5 max-w-[320px] text-[14px] leading-[1.6] text-white/75">
            Expert therapists, premium oils &amp; serene spaces at Choithram Circle.
          </p>

          {/* Two buttons */}
          <div className="mt-5 flex gap-3">
            <a
              href="https://wa.me/919755500377?text=Hi!%20I%27d%20like%20to%20book%20a%20spa%20session"
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 rounded-lg bg-[#C9A96E] py-3 text-center text-[14px] font-semibold text-[#2C2416] active:scale-[0.96] transition-transform"
            >
              Book Session
            </a>
            <Link
              href="/services"
              className="flex-1 rounded-lg border border-white/40 py-3 text-center text-[14px] font-semibold text-white active:scale-[0.96] transition-transform"
            >
              Our Services
            </Link>
          </div>

          {/* Rating badge */}
          <p className="mt-3 text-[12px] text-white/60">
            ⭐ 4.6 • 70+ Happy Clients on Google
          </p>
        </FadeUp>

        {/* Scroll indicator */}
        <div className="absolute bottom-4 left-1/2 z-[2] flex -translate-x-1/2 flex-col items-center gap-1">
          <div className="h-7 w-px bg-white/40" style={{ animation: 'scrollBounce 2s ease-in-out infinite' }} />
          <span className="text-[10px] tracking-widest text-white/40">SCROLL</span>
        </div>
      </div>

      {/* ═══════ DESKTOP HERO (existing layout - unchanged) ═══════ */}
      <div className="hidden md:block">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-5 py-16 sm:px-8 lg:grid-cols-2 lg:gap-16 lg:py-24">
          {/* Left column: text content */}
          <div className="flex flex-col items-start gap-8 text-left">
            <span
              className="inline-flex items-center gap-2 rounded-full px-5 py-2 text-sm font-medium tracking-wide"
              style={{ backgroundColor: '#F5EDE0', color: '#C9A96E', border: '1px solid #E8D5B0' }}
            >
              ✦ Indore&apos;s Premier Luxury Spa
            </span>

            <h1
              className="max-w-xl text-5xl leading-[1.1] font-light tracking-tight md:text-6xl lg:text-7xl"
              style={{ color: '#2C2416', fontFamily: "'Cormorant Garamond', 'Georgia', serif" }}
            >
              Rediscover Your{' '}
              <span className="italic" style={{ color: '#C9A96E' }}>Inner Peace</span>{' '}
              &amp; Radiance
            </h1>

            <p
              className="max-w-lg text-lg leading-relaxed"
              style={{ color: '#6B5C48', fontFamily: "'DM Sans', 'Helvetica Neue', sans-serif" }}
            >
              Experience the art of relaxation at Spa Vibes — Indore&apos;s most luxurious day spa.
              Expert therapists, premium oils, and serene spaces designed to rejuvenate your body,
              mind, and soul.
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <a
                href="https://wa.me/919755500377?text=Hi!%20I%27d%20like%20to%20book%20a%20spa%20session"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full px-8 py-4 text-base font-semibold text-white shadow-lg transition-all duration-300 hover:shadow-xl hover:scale-[1.03]"
                style={{ backgroundColor: '#C9A96E', fontFamily: "'DM Sans', sans-serif" }}
                aria-label="Book your spa session on WhatsApp"
              >
                Book Your Session <span aria-hidden="true">→</span>
              </a>
              <Link
                href="/services"
                className="inline-flex items-center gap-2 rounded-full px-8 py-4 text-base font-semibold transition-all duration-300 hover:scale-[1.03]"
                style={{ color: '#C9A96E', border: '2px solid #C9A96E', fontFamily: "'DM Sans', sans-serif" }}
                aria-label="View our spa services"
              >
                View Our Services
              </Link>
            </div>

            <div className="mt-4 grid w-full grid-cols-2 gap-4 sm:grid-cols-4" role="list" aria-label="Our achievements">
              {stats.map(({ icon, value, label }) => (
                <div
                  key={label}
                  role="listitem"
                  className="flex flex-col items-start gap-1 rounded-2xl p-4 transition-shadow duration-300 hover:shadow-md"
                  style={{ backgroundColor: '#F5EDE0' }}
                >
                  <span className="text-xl" aria-hidden="true">{icon}</span>
                  <span className="text-xl font-bold" style={{ color: '#2C2416', fontFamily: "'Cormorant Garamond', serif" }}>
                    {value}
                  </span>
                  <span className="text-xs font-medium tracking-wide" style={{ color: '#6B5C48' }}>
                    {label}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Right column: hero portrait */}
          <div className="relative flex items-center justify-center lg:justify-end">
            <div
              className="absolute -right-3 -top-3 z-0 hidden h-[95%] w-[92%] rounded-3xl border-2 lg:block"
              style={{ borderColor: '#C9A96E' }}
              aria-hidden="true"
            />
            <div className="relative z-10 overflow-hidden rounded-3xl shadow-2xl">
              <Image
                src="/images/hero-portrait.png"
                alt="A man enjoying a relaxing back massage from a professional therapist at Spa Vibes Indore"
                width={560}
                height={700}
                priority
                className="h-auto w-full max-w-[560px] object-cover"
                sizes="50vw"
              />
              <div
                className="pointer-events-none absolute inset-x-0 bottom-0 h-1/4"
                style={{ background: 'linear-gradient(to top, rgba(201,169,110,0.15) 0%, transparent 100%)' }}
                aria-hidden="true"
              />
            </div>
            <div
              className="absolute -bottom-4 -left-4 z-20 hidden size-20 rounded-full opacity-40 blur-2xl lg:block"
              style={{ backgroundColor: '#C9A96E' }}
              aria-hidden="true"
            />
          </div>
        </div>

        {/* Full-width atmospheric banner */}
        <div className="relative w-full overflow-hidden" aria-hidden="true">
          <div
            className="pointer-events-none absolute inset-0 z-10"
            style={{ background: 'linear-gradient(to bottom, #FAF6F0 0%, rgba(250,246,240,0.6) 30%, rgba(250,246,240,0.3) 60%, #FAF6F0 100%)' }}
          />
          <Image
            src="/images/hero-main.png"
            alt=""
            width={1920}
            height={600}
            className="h-[320px] w-full object-cover md:h-[420px] lg:h-[500px]"
            sizes="100vw"
            priority
          />
        </div>
      </div>
    </section>
  );
}
