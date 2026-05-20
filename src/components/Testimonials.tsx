'use client';

import FadeUp from './FadeUp';
import TouchCarousel from './TouchCarousel';

interface Review {
  name: string;
  text: string;
  date: string;
  isoDate: string;
}

const reviews: Review[] = [
  {
    name: "Priya Sharma",
    text: "The Swedish massage was absolutely divine! The ambiance, the skill of the therapist, everything was perfect. I felt like I was floating on clouds.",
    date: "2 weeks ago",
    isoDate: "2026-05-06",
  },
  {
    name: "Rahul & Sneha K.",
    text: "We celebrated our anniversary with the couple spa package. The private suite was romantic, the therapists were so professional. Best spa in Indore, hands down!",
    date: "1 month ago",
    isoDate: "2026-04-20",
  },
  {
    name: "Anita Verma",
    text: "I have chronic back pain and the deep tissue massage worked wonders. The therapist knew exactly where the knots were. Will definitely be a regular!",
    date: "3 weeks ago",
    isoDate: "2026-04-29",
  },
  {
    name: "Dr. Meera Patel",
    text: "As a doctor, I appreciate their commitment to hygiene and professionalism. The hot stone therapy was therapeutic and deeply relaxing. Highly recommend!",
    date: "1 week ago",
    isoDate: "2026-05-13",
  },
  {
    name: "Vikram Singh",
    text: "The four-hand massage is an experience like no other. Two therapists working in perfect synchrony — it was pure luxury. Worth every rupee!",
    date: "2 months ago",
    isoDate: "2026-03-20",
  },
  {
    name: "Kavita Joshi",
    text: "The aromatherapy session was heavenly. The essential oils they use are premium quality. The whole spa smells amazing. I'm already planning my next visit!",
    date: "5 days ago",
    isoDate: "2026-05-15",
  },
];

function generateReviewSchema(reviewList: Review[]) {
  return reviewList.map((review) => ({
    "@context": "https://schema.org",
    "@type": "Review",
    itemReviewed: {
      "@type": "LocalBusiness",
      name: "Spa Vibes Indore",
      image: "https://spavibe.in/images/og-image.png",
      address: {
        "@type": "PostalAddress",
        streetAddress: "Ground Floor, Samiksh Landmark, Choithram Circle, G-01, Pipliya Pala Main Rd, Choithram Mandi",
        addressLocality: "Indore",
        addressRegion: "Madhya Pradesh",
        postalCode: "452012",
        addressCountry: "IN",
      },
    },
    reviewRating: {
      "@type": "Rating",
      ratingValue: "5",
      bestRating: "5",
    },
    author: {
      "@type": "Person",
      name: review.name,
    },
    datePublished: review.isoDate,
    reviewBody: review.text,
    publisher: {
      "@type": "Organization",
      name: "Google Reviews",
    },
  }));
}

function StarRating({ size = 'text-lg' }: { size?: string }) {
  return (
    <div
      className="flex items-center gap-0.5"
      role="img"
      aria-label="5 out of 5 stars"
    >
      {Array.from({ length: 5 }).map((_, i) => (
        <span
          key={i}
          className={size}
          style={{ color: "#C9A96E" }}
          aria-hidden="true"
        >
          ★
        </span>
      ))}
    </div>
  );
}

function getInitials(name: string): string {
  return name
    .split(' ')
    .filter(Boolean)
    .map(w => w[0])
    .slice(0, 2)
    .join('')
    .toUpperCase();
}

function ReviewCard({ review, isMobile = false }: { review: Review; isMobile?: boolean }) {
  return (
    <article
      className={`testimonial-card flex flex-col rounded-2xl shadow-md transition-all duration-300 ease-out ${
        isMobile ? 'p-5' : 'p-6 sm:p-8 hover:translate-y-[-4px] hover:shadow-[0_12px_32px_rgba(44,36,22,0.1)]'
      }`}
      style={{ backgroundColor: "#FAF6F0" }}
    >
      {/* Stars */}
      <StarRating size={isMobile ? 'text-base' : 'text-lg'} />

      {/* Review Text */}
      <blockquote className="mt-4 flex-1">
        <p
          className={`leading-relaxed italic ${isMobile ? 'text-sm leading-[1.7]' : 'text-sm sm:text-base'}`}
          style={{ color: "#6B5C48" }}
        >
          &ldquo;{review.text}&rdquo;
        </p>
      </blockquote>

      {/* Divider */}
      <div
        className="my-5 h-px w-full"
        style={{ backgroundColor: "#E0D5C5" }}
        aria-hidden="true"
      />

      {/* Reviewer Info */}
      <div className="flex items-center gap-3">
        {/* Avatar with initials */}
        <div
          className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full border-2 text-sm font-bold"
          style={{
            backgroundColor: '#EDE0CC',
            borderColor: '#C9A96E',
            color: '#C9A96E',
          }}
        >
          {getInitials(review.name)}
        </div>

        <div className="min-w-0 flex-1">
          <p
            className="truncate text-sm font-bold sm:text-base"
            style={{
              color: "#2C2416",
              fontFamily: "'Cormorant Garamond', serif",
            }}
          >
            {review.name}
          </p>
          <div className="mt-0.5 flex items-center gap-1.5">
            <svg
              className="h-3.5 w-3.5 shrink-0"
              viewBox="0 0 24 24"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 01-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z"
                fill="#4285F4"
              />
              <path
                d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                fill="#34A853"
              />
              <path
                d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                fill="#FBBC05"
              />
              <path
                d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                fill="#EA4335"
              />
            </svg>
            <span
              className="text-xs font-medium"
              style={{ color: "#7A9E87" }}
            >
              Verified
            </span>
          </div>
        </div>

        <time
          dateTime={review.isoDate}
          className="shrink-0 text-xs"
          style={{ color: "#A09484" }}
        >
          {review.date}
        </time>
      </div>
    </article>
  );
}

export default function Testimonials() {
  const reviewSchemaData = generateReviewSchema(reviews);

  return (
    <section
      aria-labelledby="testimonials-heading"
      className="testimonials-section py-20 md:py-28"
      style={{ backgroundColor: "#F5EDE0" }}
    >
      {/* Review Schema JSON-LD */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(reviewSchemaData),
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
              ✦ Client Love
            </span>

            <h2
              id="testimonials-heading"
              className="mt-3 text-3xl font-semibold leading-tight tracking-tight sm:text-4xl lg:text-5xl"
              style={{
                color: "#2C2416",
                fontFamily: "'Cormorant Garamond', serif",
              }}
            >
              What Our Guests&nbsp;Say
            </h2>

            <p
              className="mx-auto mt-5 max-w-xl text-base leading-relaxed sm:text-lg"
              style={{ color: "#6B5C48" }}
            >
              Real experiences from our valued guests — because your comfort is
              our greatest reward
            </p>
          </div>
        </FadeUp>

        {/* ── Desktop Reviews Grid (hidden on mobile) ── */}
        <div className="hidden md:grid grid-cols-1 gap-6 sm:gap-8 md:grid-cols-2 lg:grid-cols-3">
          {reviews.map((review) => (
            <ReviewCard key={review.name} review={review} />
          ))}
        </div>

        {/* ── Mobile Touch Carousel (hidden on md+) ── */}
        <div className="md:hidden">
          <TouchCarousel itemWidth="88vw" gap={12}>
            {reviews.map((review) => (
              <ReviewCard key={review.name} review={review} isMobile />
            ))}
          </TouchCarousel>
        </div>

        {/* ── Bottom CTA ── */}
        <div className="mt-14 text-center md:mt-20">
          <div className="flex flex-col items-center gap-3">
            {/* Aggregate rating */}
            <div className="flex items-center gap-2">
              <div
                className="flex items-center gap-0.5"
                aria-hidden="true"
              >
                {Array.from({ length: 5 }).map((_, i) => (
                  <span
                    key={i}
                    className="text-base"
                    style={{ color: "#C9A96E" }}
                  >
                    ★
                  </span>
                ))}
              </div>
              <span
                className="text-sm font-semibold"
                style={{ color: "#2C2416" }}
              >
                4.6/5
              </span>
              <span
                className="text-sm"
                style={{ color: "#6B5C48" }}
              >
                from 17+ reviews
              </span>
            </div>

            <a
              href="https://g.page/spavibe-indore/review"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm font-semibold tracking-wide transition-opacity duration-200 hover:opacity-80"
              style={{ color: "#C9A96E" }}
              aria-label="Read all reviews on Google"
            >
              Read all reviews on Google
              <span
                className="inline-block transition-transform duration-200"
                aria-hidden="true"
              >
                →
              </span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
