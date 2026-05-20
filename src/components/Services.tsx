'use client';

import Image from "next/image";
import Link from "next/link";
import TouchCarousel from './TouchCarousel';
import FadeUp from './FadeUp';

interface Service {
  name: string;
  slug: string;
  image: string;
  description: string;
  price: string;
  duration: string;
}

const services: Service[] = [
  {
    name: "Swedish Massage",
    slug: "swedish-massage",
    image: "/images/service-swedish.png",
    description:
      "Gentle flowing strokes to ease tension and promote deep relaxation",
    price: "₹1,499",
    duration: "60 min",
  },
  {
    name: "Royal Balinese",
    slug: "royal-balinese",
    image: "/images/service-balinese.png",
    description:
      "Ancient Balinese techniques combining stretching, acupressure & aromatherapy",
    price: "₹1,999",
    duration: "75 min",
  },
  {
    name: "Couple Spa",
    slug: "couple-spa",
    image: "/images/service-couple-spa.png",
    description:
      "Share a blissful spa experience in our romantic private couple suite",
    price: "₹3,499",
    duration: "90 min",
  },
  {
    name: "Deep Tissue",
    slug: "deep-tissue",
    image: "/images/service-deep-tissue.png",
    description:
      "Targeted pressure to release chronic muscle tension and knots",
    price: "₹1,799",
    duration: "60 min",
  },
  {
    name: "Thai Massage",
    slug: "thai-massage",
    image: "/images/service-thai.png",
    description:
      "Traditional Thai stretching and pressure for flexibility and energy flow",
    price: "₹1,699",
    duration: "60 min",
  },
  {
    name: "Aromatherapy",
    slug: "aromatherapy",
    image: "/images/service-aromatherapy.png",
    description:
      "Premium essential oils blended for your unique relaxation needs",
    price: "₹1,899",
    duration: "75 min",
  },
  {
    name: "Hot Stone",
    slug: "hot-stone",
    image: "/images/service-hot-stone.png",
    description:
      "Heated basalt stones melt away stress and soothe tired muscles",
    price: "₹2,199",
    duration: "90 min",
  },
  {
    name: "Four-Hand Massage",
    slug: "four-hand-massage",
    image: "/images/service-four-hand.png",
    description:
      "Two therapists in perfect synchrony for the ultimate indulgence",
    price: "₹2,999",
    duration: "60 min",
  },
];

export default function Services() {
  return (
    <section
      aria-labelledby="services-heading"
      className="services-section py-20 md:py-28"
      style={{ backgroundColor: "#F5EDE0" }}
    >
      {/* Scoped hover styles — pure CSS, no client JS needed */}
      <style
        dangerouslySetInnerHTML={{
          __html: `
            .service-book-btn:hover {
              background-color: #A07850 !important;
            }
            .services-cta-link:hover {
              color: #A07850 !important;
            }
          `,
        }}
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* ── Section Header ── */}
        <FadeUp>
          <div className="mx-auto mb-14 max-w-2xl text-center md:mb-20">
            <span
              className="mb-4 inline-block text-sm font-medium tracking-[0.2em] uppercase"
              style={{ color: "#C9A96E" }}
            >
              ✦ Our Signature Treatments
            </span>

            <h2
              id="services-heading"
              className="mt-3 text-3xl font-semibold leading-tight tracking-tight sm:text-4xl lg:text-5xl"
              style={{
                color: "#2C2416",
                fontFamily: "'Cormorant Garamond', serif",
              }}
            >
              Luxury Treatments Tailored&nbsp;for&nbsp;You
            </h2>

            <p
              className="mx-auto mt-5 max-w-xl text-base leading-relaxed sm:text-lg"
              style={{ color: "#6B5C48" }}
            >
              From gentle Swedish relaxation to invigorating deep tissue therapy
              — discover the perfect treatment for your needs
            </p>
          </div>
        </FadeUp>

        {/* ── Desktop Services Grid (hidden on mobile) ── */}
        <div className="hidden md:grid grid-cols-1 gap-6 sm:gap-8 md:grid-cols-2 lg:grid-cols-4">
          {services.map((service) => (
            <article
              key={service.slug}
              className="group flex flex-col overflow-hidden rounded-2xl shadow-md transition-all duration-300 ease-out hover:-translate-y-2 hover:shadow-xl"
              style={{ backgroundColor: "#FAF6F0" }}
            >
              {/* Card Image */}
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image
                  src={service.image}
                  alt={`${service.name} treatment at Spa Vibes Indore`}
                  width={800}
                  height={600}
                  className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-110"
                  sizes="(max-width: 640px) 100vw, (max-width: 768px) 50vw, 25vw"
                />
              </div>

              {/* Card Body */}
              <div className="flex flex-1 flex-col px-5 pt-5 pb-6">
                {/* Gold accent line */}
                <div
                  className="mb-3 h-0.5 w-8 rounded-full"
                  style={{ backgroundColor: "#C9A96E" }}
                  aria-hidden="true"
                />

                <h3
                  className="text-lg font-semibold leading-snug"
                  style={{
                    color: "#2C2416",
                    fontFamily: "'Cormorant Garamond', serif",
                  }}
                >
                  {service.name}
                </h3>

                <p
                  className="mt-2 flex-1 text-sm leading-relaxed"
                  style={{ color: "#6B5C48" }}
                >
                  {service.description}
                </p>

                {/* CTA */}
                <div className="mt-5 flex items-center justify-end">
                  <a
                    href={`https://wa.me/919755500377?text=Hi!%20I%27d%20like%20to%20book%20${encodeURIComponent(service.name)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Book ${service.name} on WhatsApp`}
                    className="service-book-btn inline-flex shrink-0 items-center rounded-full px-4 py-2 text-xs font-semibold tracking-wide uppercase transition-colors duration-200"
                    style={{
                      backgroundColor: "#C9A96E",
                      color: "#FAF6F0",
                    }}
                  >
                    Book Now
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* ── Mobile Touch Carousel (hidden on md+) ── */}
        <div className="md:hidden">
          <TouchCarousel itemWidth="82vw" gap={12}>
            {services.map((service) => (
              <article
                key={service.slug}
                className="flex flex-col overflow-hidden rounded-2xl shadow-md"
                style={{ backgroundColor: "#FAF6F0" }}
              >
                {/* Card Image */}
                <div className="relative overflow-hidden" style={{ height: '200px' }}>
                  <Image
                    src={service.image}
                    alt={`${service.name} treatment at Spa Vibes Indore`}
                    width={800}
                    height={600}
                    className="h-full w-full object-cover"
                    sizes="82vw"
                  />
                </div>

                {/* Card Body */}
                <div className="p-4">
                  {/* Gold accent line */}
                  <div
                    className="mb-3 h-0.5 w-8 rounded-full"
                    style={{ backgroundColor: "#C9A96E" }}
                    aria-hidden="true"
                  />

                  <h3
                    className="text-lg font-semibold leading-snug"
                    style={{
                      color: "#2C2416",
                      fontFamily: "'Cormorant Garamond', serif",
                    }}
                  >
                    {service.name}
                  </h3>

                  <p
                    className="mt-2 text-sm leading-relaxed"
                    style={{ color: "#6B5C48" }}
                  >
                    {service.description}
                  </p>

                  {/* CTA */}
                  <div className="mt-4 flex items-center justify-end">
                    <a
                      href={`https://wa.me/919755500377?text=Hi!%20I%27d%20like%20to%20book%20${encodeURIComponent(service.name)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Book ${service.name} on WhatsApp`}
                      className="service-book-btn inline-flex shrink-0 items-center rounded-full px-4 py-2 text-xs font-semibold tracking-wide uppercase transition-colors duration-200"
                      style={{
                        backgroundColor: "#C9A96E",
                        color: "#FAF6F0",
                      }}
                    >
                      Book Now
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </TouchCarousel>
        </div>

        {/* ── Bottom CTA ── */}
        <div className="mt-14 text-center md:mt-20">
          {/* Desktop: inline link */}
          <Link
            href="/services"
            className="services-cta-link hidden md:inline-flex items-center gap-2 text-base font-semibold tracking-wide transition-colors duration-200"
            style={{ color: "#C9A96E" }}
            aria-label="View full menu and prices"
          >
            View Full Menu &amp; Prices
            <span
              className="inline-block transition-transform duration-200"
              aria-hidden="true"
            >
              →
            </span>
          </Link>

          {/* Mobile: full-width button */}
          <Link
            href="/services"
            className="md:hidden block mx-5 h-12 leading-[3rem] rounded-xl text-center font-semibold text-white"
            style={{ backgroundColor: "#C9A96E" }}
            aria-label="View full menu and prices"
          >
            View Full Menu &amp; Prices
          </Link>
        </div>
      </div>
    </section>
  );
}
