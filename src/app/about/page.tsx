import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'About Us | Spa Vibes Indore — Our Story & Team',
  description:
    'Learn about Spa Vibes Indore — our journey, our mission, and the passionate team behind Indore\'s most trusted luxury day spa at Choithram Circle.',
  alternates: {
    canonical: 'https://spavibe.in/about',
  },
};

const values = [
  {
    icon: '🌿',
    title: 'Holistic Wellness',
    description:
      'We believe true wellness encompasses body, mind, and spirit. Every treatment is designed to restore balance and harmony.',
  },
  {
    icon: '✨',
    title: 'Excellence',
    description:
      'From our therapists\' training to the products we use, we maintain the highest standards in every detail of your experience.',
  },
  {
    icon: '🤝',
    title: 'Trust & Integrity',
    description:
      'Transparent pricing, honest recommendations, and genuine care for every guest who walks through our doors.',
  },
  {
    icon: '🧼',
    title: 'Hygiene First',
    description:
      'Medical-grade sanitisation protocols, fresh linens for every guest, and individually sealed products — your safety is non-negotiable.',
  },
];


export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative bg-[#F5EDE0] pt-32 pb-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-block text-sm font-medium tracking-widest uppercase text-[#C9A96E] mb-4">
            ✦ Our Journey
          </span>
          <h1
            className="text-4xl sm:text-5xl lg:text-6xl font-bold text-[#2C2416] mb-6"
            style={{ fontFamily: 'var(--font-cormorant)' }}
          >
            Our Story
          </h1>
          <p className="text-lg text-[#6B5C48] max-w-2xl mx-auto">
            From a dream born in the heart of Indore to the city&apos;s most
            trusted luxury spa — this is the story of Spa Vibes.
          </p>
        </div>
      </section>

      {/* Story */}
      <section className="bg-[#FAF6F0] py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="space-y-6 text-[#6B5C48] leading-relaxed text-base md:text-lg">
            <p>
              Spa Vibes was born from a simple yet powerful belief:{' '}
              <em className="text-[#C9A96E] font-medium">
                everyone deserves a sanctuary
              </em>
              . In the bustling energy of Indore — a city that never slows down
              — we saw the need for a space where people could pause, breathe,
              and truly reconnect with themselves.
            </p>
            <p>
              Founded over a decade ago near Choithram Circle, our
              spa began as a small treatment room with big dreams. Today, we are
              proud to be Indore&apos;s highest-rated luxury day spa, serving
              thousands of guests each year with a team of internationally
              certified therapists.
            </p>
            <p>
              Experience the art of relaxation at Spa Vibes — Indore&apos;s most
              trusted wellness sanctuary. Every detail at Spa Vibes — from
              the warm glow of our candles to the premium essential oils on your
              skin — is thoughtfully curated to create an experience that
              transcends the ordinary. We don&apos;t just offer massages; we
              offer a journey of restoration.
            </p>
          </div>
        </div>
      </section>

      {/* Mission */}
      <section className="bg-[#2C2416] py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <span className="inline-block text-sm font-medium tracking-widest uppercase text-[#C9A96E]">
            ✦ Our Mission
          </span>
          <h2
            className="text-3xl sm:text-4xl font-bold text-[#FAF6F0]"
            style={{ fontFamily: 'var(--font-cormorant)' }}
          >
            To be Indore&apos;s Most Trusted Wellness Destination
          </h2>
          <p className="text-[#E0D5C5] text-lg leading-relaxed max-w-2xl mx-auto">
            We are committed to providing world-class spa experiences rooted in
            authenticity, professionalism, and heartfelt hospitality. Every guest
            leaves feeling rejuvenated, valued, and already planning their next
            visit.
          </p>
        </div>
      </section>

      {/* Values */}
      <section className="bg-[#F5EDE0] py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <span className="inline-block text-sm font-medium tracking-widest uppercase text-[#C9A96E] mb-3">
              ✦ What We Stand For
            </span>
            <h2
              className="text-3xl sm:text-4xl font-bold text-[#2C2416]"
              style={{ fontFamily: 'var(--font-cormorant)' }}
            >
              Our Core Values
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value) => (
              <div
                key={value.title}
                className="bg-white rounded-2xl p-6 text-center shadow-sm hover:shadow-lg transition-shadow duration-300 border border-[#E0D5C5]/50"
              >
                <div className="text-4xl mb-4">{value.icon}</div>
                <h3
                  className="text-xl font-bold text-[#2C2416] mb-2"
                  style={{ fontFamily: 'var(--font-cormorant)' }}
                >
                  {value.title}
                </h3>
                <p className="text-sm text-[#6B5C48] leading-relaxed">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
