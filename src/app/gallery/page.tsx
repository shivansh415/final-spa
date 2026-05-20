import { Metadata } from 'next';
import Image from 'next/image';

export const metadata: Metadata = {
  title: 'Gallery | Spa Vibes Indore — Our Spa Spaces',
  description:
    'Take a virtual tour of Spa Vibes Indore — our luxury treatment rooms, couple suites, relaxation lounges, and serene spa interiors at Choithram Circle.',
  alternates: {
    canonical: 'https://spavibe.in/gallery',
  },
};

const galleryImages = [
  {
    src: '/images/spavibe3.jpg',
    alt: 'Spa Vibes Indore storefront entrance during the day',
    title: 'Our Spa Entrance',
    description: 'Welcome to Spa Vibes at Choithram Circle',
    span: 'col-span-1 md:col-span-2',
  },
  {
    src: '/images/spavibe1.jpg',
    alt: 'Private treatment room with ambient purple lighting at Spa Vibes Indore',
    title: 'Private Treatment Room',
    description: 'Your personal sanctuary of calm',
    span: 'col-span-1',
  },
  {
    src: '/images/spavibe2.jpg',
    alt: 'Reception and lounge area at Spa Vibes Indore',
    title: 'Reception & Lounge',
    description: 'Where your journey to relaxation begins',
    span: 'col-span-1',
  },
  {
    src: '/images/spavibe4.jpg',
    alt: 'Spa Vibes Indore storefront at night with illuminated signage',
    title: 'Evening Ambiance',
    description: 'Our beautiful evening glow',
    span: 'col-span-1 md:col-span-2',
  },
];

export default function GalleryPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative bg-[#F5EDE0] pt-32 pb-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-block text-sm font-medium tracking-widest uppercase text-[#C9A96E] mb-4">
            ✦ Virtual Tour
          </span>
          <h1
            className="text-4xl sm:text-5xl lg:text-6xl font-bold text-[#2C2416] mb-6"
            style={{ fontFamily: 'var(--font-cormorant)' }}
          >
            Our Spa Spaces
          </h1>
          <p className="text-lg text-[#6B5C48] max-w-2xl mx-auto">
            Every corner of Spa Vibes is thoughtfully designed to transport you to
            a world of tranquility. Take a peek inside our sanctuary.
          </p>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="bg-[#FAF6F0] py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {galleryImages.map((image, index) => (
              <div
                key={index}
                className={`${image.span} group relative overflow-hidden rounded-2xl shadow-md cursor-pointer`}
              >
                <div className="relative aspect-[4/3] w-full">
                  <Image
                    src={image.src}
                    alt={image.alt}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                    sizes={
                      image.span.includes('col-span-2')
                        ? '(max-width: 768px) 100vw, 66vw'
                        : '(max-width: 768px) 100vw, 33vw'
                    }
                  />
                </div>

                {/* Hover Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#2C2416]/80 via-[#2C2416]/20 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500">
                  <div className="absolute bottom-0 left-0 right-0 p-6 translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                    <h3
                      className="text-xl font-bold text-white mb-1"
                      style={{ fontFamily: 'var(--font-cormorant)' }}
                    >
                      {image.title}
                    </h3>
                    <p className="text-sm text-[#E8D5B0]">
                      {image.description}
                    </p>
                  </div>
                </div>

                {/* Gold border on hover */}
                <div className="absolute inset-0 border-2 border-[#C9A96E] rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[#EDE0CC] py-16">
        <div className="mx-auto max-w-3xl px-4 text-center space-y-6">
          <h2
            className="text-3xl sm:text-4xl font-bold text-[#2C2416]"
            style={{ fontFamily: 'var(--font-cormorant)' }}
          >
            Ready to Experience It In Person?
          </h2>
          <p className="text-[#6B5C48]">
            Photos only tell half the story. Visit Spa Vibes to experience the
            ambiance, the aromas, and the warmth firsthand.
          </p>
          <a
            href="/contact"
            className="inline-flex items-center gap-2 bg-[#C9A96E] text-white font-semibold px-8 py-4 rounded-full hover:bg-[#A07850] transition-all duration-300 hover:shadow-lg hover:shadow-[#C9A96E]/25"
            aria-label="Book your spa session"
          >
            Book Your Visit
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
      </section>
    </>
  );
}
