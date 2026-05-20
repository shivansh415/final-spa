'use client';

import Image from "next/image";
import Link from "next/link";
import FadeUp from './FadeUp';

interface GalleryImage {
  src: string;
  alt: string;
  title: string;
  colSpan: string;
  width: number;
  height: number;
}

const galleryImages: GalleryImage[] = [
  {
    src: "/images/spavibe3.jpg",
    alt: "Spa Vibes Indore storefront and entrance",
    title: "Our Spa Entrance",
    colSpan: "md:col-span-2",
    width: 1200,
    height: 800,
  },
  {
    src: "/images/spavibe1.jpg",
    alt: "Private treatment room with ambient purple lighting at Spa Vibes Indore",
    title: "Private Treatment Room",
    colSpan: "",
    width: 800,
    height: 800,
  },
  {
    src: "/images/spavibe2.jpg",
    alt: "Reception and lounge area at Spa Vibes Indore",
    title: "Reception & Lounge",
    colSpan: "",
    width: 800,
    height: 800,
  },
  {
    src: "/images/spavibe4.jpg",
    alt: "Spa Vibes Indore night view storefront",
    title: "Evening Ambiance",
    colSpan: "md:col-span-2",
    width: 1200,
    height: 800,
  },
];

export default function Gallery() {
  return (
    <section
      aria-labelledby="gallery-heading"
      className="gallery-section py-20 md:py-28"
      style={{ backgroundColor: "#FAF6F0" }}
    >
      {/* Scoped hover styles — pure CSS, no client JS needed */}
      <style
        dangerouslySetInnerHTML={{
          __html: `
            .gallery-card:hover .gallery-img {
              transform: scale(1.08);
            }
            .gallery-card:hover .gallery-overlay {
              opacity: 1;
            }
            .gallery-card:hover .gallery-title {
              opacity: 1;
              transform: translateY(0);
            }
            .gallery-card:hover {
              border-color: #C9A96E !important;
              box-shadow: 0 8px 30px rgba(201, 169, 110, 0.25);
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
              ✦ Our Sanctuary
            </span>

            <h2
              id="gallery-heading"
              className="mt-3 text-3xl font-semibold leading-tight tracking-tight sm:text-4xl lg:text-5xl"
              style={{
                color: "#2C2416",
                fontFamily: "'Cormorant Garamond', serif",
              }}
            >
              Step Inside Spa&nbsp;Vibe
            </h2>

            <p
              className="mx-auto mt-5 max-w-xl text-base leading-relaxed sm:text-lg"
              style={{ color: "#6B5C48" }}
            >
              Every corner of our spa is designed to transport you to a world of
              tranquility
            </p>
          </div>
        </FadeUp>

        {/* ── Gallery Grid ── */}
        <FadeUp delay={0.15}>
          <div
            className="grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-5 lg:gap-6"
            role="list"
            aria-label="Gallery images of Spa Vibes Indore"
          >
            {galleryImages.map((image) => (
              <div
                key={image.src}
                role="listitem"
                className={`gallery-card group relative overflow-hidden rounded-xl md:rounded-2xl border-2 transition-all duration-500 ease-out ${image.colSpan}`}
                style={{
                  borderColor: "transparent",
                }}
              >
                {/* Image container */}
                <div className="relative w-full overflow-hidden h-[160px] md:h-auto md:aspect-[4/3]">
                  <Image
                    src={image.src}
                    alt={image.alt}
                    width={image.width}
                    height={image.height}
                    className="gallery-img h-full w-full object-cover transition-transform duration-700 ease-out"
                    sizes={
                      image.colSpan
                        ? "(max-width: 768px) 50vw, 66vw"
                        : "(max-width: 768px) 50vw, 33vw"
                    }
                  />

                  {/* Hover overlay (desktop only) */}
                  <div
                    className="gallery-overlay absolute inset-0 hidden md:flex items-end opacity-0 transition-opacity duration-500 ease-out"
                    style={{
                      background:
                        "linear-gradient(to top, rgba(44, 36, 22, 0.75) 0%, rgba(44, 36, 22, 0.15) 50%, transparent 100%)",
                    }}
                    aria-hidden="true"
                  >
                    {/* Gold accent line + title */}
                    <div className="w-full p-5 sm:p-6">
                      <div
                        className="mb-2.5 h-0.5 w-10 rounded-full"
                        style={{ backgroundColor: "#C9A96E" }}
                      />
                      <h3
                        className="gallery-title translate-y-3 text-lg font-semibold opacity-0 transition-all duration-500 ease-out sm:text-xl"
                        style={{
                          color: "#FAF6F0",
                          fontFamily: "'Cormorant Garamond', serif",
                        }}
                      >
                        {image.title}
                      </h3>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </FadeUp>

        {/* ── Bottom CTA ── */}
        <div className="mt-14 text-center md:mt-20">
          {/* Desktop: inline link */}
          <Link
            href="/gallery"
            className="hidden md:inline-flex items-center gap-2 text-base font-semibold tracking-wide transition-colors duration-200 hover:opacity-80"
            style={{ color: "#C9A96E" }}
            aria-label="Explore the full gallery of Spa Vibes Indore"
          >
            Explore Our Full Gallery
            <span
              className="inline-block transition-transform duration-200"
              aria-hidden="true"
            >
              →
            </span>
          </Link>

          {/* Mobile: full-width button */}
          <Link
            href="/gallery"
            className="md:hidden block mx-5 h-12 leading-[3rem] rounded-xl text-center font-semibold text-white"
            style={{ backgroundColor: "#C9A96E" }}
            aria-label="Explore the full gallery of Spa Vibes Indore"
          >
            Explore Full Gallery
          </Link>
        </div>
      </div>
    </section>
  );
}
