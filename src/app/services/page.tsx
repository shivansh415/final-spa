import { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Services & Price List | Spa Vibes Indore',
  description:
    'Explore our full menu of luxury spa treatments in Indore — Swedish massage, deep tissue, couple spa, Thai massage, aromatherapy, hot stone & more. Transparent pricing, no hidden charges.',
  alternates: {
    canonical: 'https://spavibe.in/services',
  },
};

const services = [
  {
    name: 'Swedish Massage',
    slug: 'swedish-massage',
    image: '/images/service-swedish.png',
    description:
      'The classic Swedish massage uses long, flowing strokes combined with gentle kneading to ease muscle tension, improve circulation, and promote total relaxation. Perfect for first-time spa visitors and those seeking a gentle, restorative experience.',
    durations: [
      { time: '60 min', price: '₹1,499' },
      { time: '90 min', price: '₹2,099' },
    ],
  },
  {
    name: 'Royal Balinese',
    slug: 'royal-balinese',
    image: '/images/service-balinese.png',
    description:
      'Inspired by the ancient wellness traditions of Bali, this signature treatment combines deep-tissue stretching, acupressure, and aromatherapy. A holistic journey that harmonises body, mind, and spirit.',
    durations: [
      { time: '75 min', price: '₹1,999' },
      { time: '90 min', price: '₹2,499' },
    ],
  },
  {
    name: 'Couple Spa',
    slug: 'couple-spa',
    image: '/images/service-couple-spa.png',
    description:
      'Share a blissful experience in our romantic private couple suite. Two therapists work in synchrony while you and your partner relax side by side with candles, rose petals, and optional champagne.',
    durations: [
      { time: '60 min', price: '₹3,499' },
      { time: '90 min', price: '₹4,499' },
    ],
  },
  {
    name: 'Deep Tissue Massage',
    slug: 'deep-tissue',
    image: '/images/service-deep-tissue.png',
    description:
      'Targeted, firm-pressure therapy designed to release chronic muscle tension and adhesions deep within the tissue. Ideal for athletes, desk workers, and anyone dealing with persistent aches and stiffness.',
    durations: [
      { time: '60 min', price: '₹1,799' },
      { time: '90 min', price: '₹2,399' },
    ],
  },
  {
    name: 'Thai Massage',
    slug: 'thai-massage',
    image: '/images/service-thai.png',
    description:
      'An ancient healing art combining passive stretching, acupressure, and rhythmic compression. Performed on a floor mat, Thai massage improves flexibility, energy flow, and overall vitality without the use of oils.',
    durations: [
      { time: '60 min', price: '₹1,699' },
      { time: '90 min', price: '₹2,199' },
    ],
  },
  {
    name: 'Aromatherapy Massage',
    slug: 'aromatherapy',
    image: '/images/service-aromatherapy.png',
    description:
      'A sensory journey using premium essential oils custom-blended for your needs — lavender for calm, eucalyptus for energy, or chamomile for sleep. Gentle massage techniques deliver oils deep into the skin.',
    durations: [
      { time: '75 min', price: '₹1,899' },
      { time: '90 min', price: '₹2,499' },
    ],
  },
  {
    name: 'Hot Stone Therapy',
    slug: 'hot-stone',
    image: '/images/service-hot-stone.png',
    description:
      'Smooth, heated basalt stones are placed on key energy points and used as massage tools. The deep, penetrating warmth melts away muscle tension, reduces stress hormones, and promotes profound relaxation.',
    durations: [
      { time: '90 min', price: '₹2,199' },
      { time: '120 min', price: '₹2,899' },
    ],
  },
  {
    name: 'Four-Hand Massage',
    slug: 'four-hand',
    image: '/images/service-four-hand.png',
    description:
      'The ultimate indulgence — two expert therapists work in perfect synchrony, doubling the sensory input and creating a deeply immersive, almost meditative experience. Once you try it, nothing else compares.',
    durations: [
      { time: '60 min', price: '₹2,999' },
      { time: '90 min', price: '₹3,999' },
    ],
  },
];

export default function ServicesPage() {
  return (
    <>
      {/* Hero Banner */}
      <section className="relative bg-[#F5EDE0] pt-32 pb-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-block text-sm font-medium tracking-widest uppercase text-[#C9A96E] mb-4">
            ✦ Our Treatments
          </span>
          <h1
            className="text-4xl sm:text-5xl lg:text-6xl font-bold text-[#2C2416] mb-6"
            style={{ fontFamily: 'var(--font-cormorant)' }}
          >
            Our Services
          </h1>
          <p className="text-lg text-[#6B5C48] max-w-2xl mx-auto">
            Every treatment is crafted with care by certified therapists using
            premium products. No hidden charges — what you see is what you pay.
          </p>
        </div>
      </section>



      {/* Services List */}
      <section className="bg-[#FAF6F0] py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="space-y-16">
            {services.map((service, index) => (
              <article
                key={service.slug}
                className={`flex flex-col ${
                  index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'
                } gap-8 lg:gap-12 items-center`}
              >
                {/* Image */}
                <div className="w-full lg:w-1/2">
                  <div className="relative overflow-hidden rounded-2xl shadow-lg group">
                    <Image
                      src={service.image}
                      alt={`${service.name} treatment at Spa Vibes Indore`}
                      width={800}
                      height={600}
                      className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#2C2416]/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  </div>
                </div>

                {/* Content */}
                <div className="w-full lg:w-1/2 space-y-5">
                  <div className="flex items-center gap-3">
                    <div className="h-px flex-1 bg-[#C9A96E]/30 max-w-[60px]" />
                    <span className="text-xs font-medium tracking-widest uppercase text-[#C9A96E]">
                      Treatment {String(index + 1).padStart(2, '0')}
                    </span>
                  </div>

                  <h2
                    className="text-3xl sm:text-4xl font-bold text-[#2C2416]"
                    style={{ fontFamily: 'var(--font-cormorant)' }}
                  >
                    {service.name}
                  </h2>

                  <p className="text-[#6B5C48] leading-relaxed text-base">
                    {service.description}
                  </p>



                  <a
                    href={`https://wa.me/919755500377?text=Hi!%20I%27d%20like%20to%20book%20${encodeURIComponent(service.name)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 bg-[#C9A96E] text-white font-semibold px-7 py-3 rounded-full hover:bg-[#A07850] transition-all duration-300 hover:shadow-lg hover:shadow-[#C9A96E]/25"
                    aria-label={`Book ${service.name} treatment on WhatsApp`}
                  >
                    Book This Treatment
                    <svg
                      className="w-4 h-4"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M17 8l4 4m0 0l-4 4m4-4H3"
                      />
                    </svg>
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="bg-[#EDE0CC] py-16">
        <div className="mx-auto max-w-3xl px-4 text-center space-y-6">
          <h2
            className="text-3xl sm:text-4xl font-bold text-[#2C2416]"
            style={{ fontFamily: 'var(--font-cormorant)' }}
          >
            Not Sure Which Treatment to Choose?
          </h2>
          <p className="text-[#6B5C48]">
            Our expert therapists will recommend the perfect treatment based on
            your needs. Call us or send a WhatsApp message for a free
            consultation.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="tel:+919755500377"
              className="inline-flex items-center justify-center gap-2 bg-[#2C2416] text-white font-semibold px-7 py-3.5 rounded-full hover:bg-[#3d3220] transition-colors"
              aria-label="Call Spa Vibes Indore"
            >
              📞 Call Now
            </a>
            <a
              href="https://wa.me/919755500377?text=Hi!%20I%20need%20help%20choosing%20a%20treatment"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 bg-[#25D366] text-white font-semibold px-7 py-3.5 rounded-full hover:bg-[#1da851] transition-colors"
              aria-label="Chat on WhatsApp"
            >
              💬 WhatsApp Us
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
