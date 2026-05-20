'use client';

import FadeUp from './FadeUp';

const trustSignals = [
  {
    icon: '✨',
    title: 'Expert Therapists',
    description:
      'Certified professionals with 5+ years of experience in international massage techniques',
  },
  {
    icon: '🌿',
    title: 'Premium Products',
    description:
      'We use only organic, cruelty-free essential oils and premium massage products',
  },
  {
    icon: '🔒',
    title: 'Complete Privacy',
    description:
      'Private treatment suites ensuring your comfort and confidentiality',
  },
  {
    icon: '💰',
    title: 'Transparent Pricing',
    description:
      'No hidden charges. What you see is what you pay. Always.',
  },
  {
    icon: '🏠',
    title: 'Serene Ambiance',
    description:
      'Thoughtfully designed spaces for the ultimate relaxation experience',
  },
  {
    icon: '⭐',
    title: '4.6 Star Rated',
    description:
      '17+ verified Google reviews from satisfied clients across Indore',
  },
] as const;

export default function WhyUs() {
  return (
    <section
      aria-labelledby="why-us-heading"
      className="bg-[#2C2416] py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* ── Section Header ── */}
        <FadeUp>
          <div className="mx-auto max-w-2xl text-center">
            <span className="inline-block text-sm font-medium tracking-widest text-[#C9A96E] uppercase">
              ✦ Why Choose Spa Vibes
            </span>

            <h2
              id="why-us-heading"
              className="mt-4 text-3xl font-bold tracking-tight text-[#FAF6F0] sm:text-4xl lg:text-5xl"
              style={{ fontFamily: 'var(--font-cormorant, serif)' }}
            >
              Indore&rsquo;s Most Trusted Luxury&nbsp;Spa
            </h2>

            <p className="mt-4 text-base leading-relaxed text-[#C9A96E]/70 sm:text-lg">
              Six reasons our guests keep coming back — and why you will too.
            </p>
          </div>
        </FadeUp>

        {/* ── USP Grid ── */}
        <FadeUp delay={0.2}>
          <ul
            role="list"
            className="mt-14 grid gap-5 sm:mt-16 grid-cols-2 lg:mt-20 lg:grid-cols-3"
          >
            {trustSignals.map(({ icon, title, description }) => (
              <li
                key={title}
                className="group relative rounded-2xl border border-[#C9A96E]/10 bg-[#362E22]/60 px-3 py-5 sm:px-6 sm:py-8 backdrop-blur-sm transition-all duration-300 hover:border-[#C9A96E]/30 hover:bg-[#362E22] hover:shadow-[0_0_30px_rgba(201,169,110,0.08)] flex flex-col items-center text-center sm:items-start sm:text-left"
              >
                {/* glow accent on hover */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -inset-px rounded-2xl opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                  style={{
                    background:
                      'radial-gradient(600px circle at var(--mouse-x, 50%) var(--mouse-y, 50%), rgba(201,169,110,0.06), transparent 40%)',
                  }}
                />

                <span
                  aria-hidden="true"
                  className="flex h-10 w-10 sm:h-14 sm:w-14 items-center justify-center rounded-xl bg-[#C9A96E]/10 text-2xl sm:text-3xl transition-transform duration-300 group-hover:scale-110"
                >
                  {icon}
                </span>

                <h3 className="mt-3 sm:mt-5 text-sm sm:text-lg font-bold sm:font-semibold text-[#E8D5B0] transition-colors duration-300 group-hover:text-[#C9A96E]">
                  {title}
                </h3>

                <p className="mt-1 sm:mt-2 text-xs sm:text-sm leading-relaxed text-[#A89B88] line-clamp-3 sm:line-clamp-none">
                  {description}
                </p>
              </li>
            ))}
          </ul>
        </FadeUp>
      </div>
    </section>
  );
}
