export default function StructuredData() {
  const localBusiness = {
    "@context": "https://schema.org",
    "@type": ["HealthAndBeautyBusiness", "DaySpa"],
    "@id": "https://spavibe.in/#business",
    name: "Spa Vibes Indore",
    alternateName: "Spa Vibes",
    description:
      "Indore's most trusted luxury spa offering Swedish massage, deep tissue massage, couples spa, aromatherapy, Royal Balinese massage, hot stone therapy, Thai massage, four-hand massage, and holistic wellness treatments.",
    url: "https://spavibe.in",
    telephone: "+91-97555-00377",
    foundingDate: "2024",
    priceRange: "₹₹₹",
    currenciesAccepted: "INR",
    paymentAccepted: "Cash, Credit Card, UPI, Paytm",
    address: {
      "@type": "PostalAddress",
      streetAddress:
        "Ground Floor, Samiksh Landmark, Choithram Circle, G-01, Pipliya Pala Main Rd, Choithram Mandi",
      addressLocality: "Indore",
      addressRegion: "Madhya Pradesh",
      postalCode: "452012",
      addressCountry: "IN",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 22.7196,
      longitude: 75.8577,
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
          "Sunday",
        ],
        opens: "10:30",
        closes: "23:30",
      },
    ],
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: "4.6",
      reviewCount: "17",
      bestRating: "5",
      worstRating: "1",
    },
    image: [
      "https://spavibe.in/images/spavibe1.jpg",
      "https://spavibe.in/images/spavibe2.jpg",
      "https://spavibe.in/images/spavibe3.jpg",
      "https://spavibe.in/images/spavibe4.jpg",
    ],
    sameAs: [
      "https://www.instagram.com/spavibe_indore",
      "https://g.page/spavibe-indore",
    ],
    hasMap: "https://maps.google.com/?q=Spa+Vibes+Indore",
    amenityFeature: [
      {
        "@type": "LocationFeatureSpecification",
        name: "Private Rooms",
        value: true,
      },
      {
        "@type": "LocationFeatureSpecification",
        name: "Couples Treatment",
        value: true,
      },
      {
        "@type": "LocationFeatureSpecification",
        name: "Air Conditioned",
        value: true,
      },
      {
        "@type": "LocationFeatureSpecification",
        name: "Parking",
        value: true,
      },
    ],
  };

  const services = [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: "Swedish Massage in Indore",
      description:
        "Full body Swedish massage using premium essential oils for complete relaxation and stress relief at Spa Vibes Indore.",
      provider: { "@id": "https://spavibe.in/#business" },
      areaServed: "Indore",
      offers: {
        "@type": "Offer",
        price: "1499",
        priceCurrency: "INR",
        availability: "https://schema.org/InStock",
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: "Royal Balinese Massage in Indore",
      description:
        "Ancient Balinese techniques combining stretching, acupressure & aromatherapy at Spa Vibes Indore.",
      provider: { "@id": "https://spavibe.in/#business" },
      areaServed: "Indore",
      offers: {
        "@type": "Offer",
        price: "1999",
        priceCurrency: "INR",
        availability: "https://schema.org/InStock",
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: "Couples Spa in Indore",
      description:
        "Share a blissful spa experience in our romantic private couple suite at Spa Vibes Indore.",
      provider: { "@id": "https://spavibe.in/#business" },
      areaServed: "Indore",
      offers: {
        "@type": "Offer",
        price: "3499",
        priceCurrency: "INR",
        availability: "https://schema.org/InStock",
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: "Deep Tissue Massage in Indore",
      description:
        "Targeted pressure to release chronic muscle tension and knots at Spa Vibes Indore.",
      provider: { "@id": "https://spavibe.in/#business" },
      areaServed: "Indore",
      offers: {
        "@type": "Offer",
        price: "1799",
        priceCurrency: "INR",
        availability: "https://schema.org/InStock",
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: "Hot Stone Therapy in Indore",
      description:
        "Heated basalt stones melt away stress and soothe tired muscles at Spa Vibes Indore.",
      provider: { "@id": "https://spavibe.in/#business" },
      areaServed: "Indore",
      offers: {
        "@type": "Offer",
        price: "2199",
        priceCurrency: "INR",
        availability: "https://schema.org/InStock",
      },
    },
  ];

  const faq = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "What is the best spa in Indore?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Spa Vibes is rated as one of Indore's top luxury spas with a 4.6/5 rating from verified Google reviews. We offer Swedish massage, deep tissue therapy, couples spa, aromatherapy, Royal Balinese, Thai massage, hot stone therapy, and four-hand massage.",
        },
      },
      {
        "@type": "Question",
        name: "How much does a spa treatment cost in Indore?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Spa treatments at Spa Vibes Indore start from ₹1,499 for a 60-minute Swedish massage. Couples packages start from ₹3,499. Contact us at +91-97555-00377 for current offers.",
        },
      },
      {
        "@type": "Question",
        name: "Do I need to book an appointment at Spa Vibes Indore?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Appointments are recommended for guaranteed availability. You can book via WhatsApp at +91-97555-00377 or walk in based on availability. We are open daily from 10:30 AM to 11:30 PM.",
        },
      },
      {
        "@type": "Question",
        name: "What spa treatments are available at Spa Vibes Indore?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Spa Vibes offers Swedish massage, Royal Balinese massage, deep tissue massage, hot stone therapy, Thai massage, aromatherapy, four-hand massage, and romantic couples spa packages in Indore.",
        },
      },
      {
        "@type": "Question",
        name: "Where is Spa Vibes located in Indore?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Spa Vibes is located at Ground Floor, Samiksh Landmark, Choithram Circle, G-01, Pipliya Pala Main Rd, Choithram Mandi, Indore, Madhya Pradesh 452012. We are open daily from 10:30 AM to 11:30 PM.",
        },
      },
    ],
  };

  const website = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    url: "https://spavibe.in",
    name: "Spa Vibes Indore",
    description: "Luxury Spa & Wellness Centre in Indore, Madhya Pradesh",
  };

  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: "https://spavibe.in",
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Services",
        item: "https://spavibe.in/services",
      },
      {
        "@type": "ListItem",
        position: 3,
        name: "Gallery",
        item: "https://spavibe.in/gallery",
      },
      {
        "@type": "ListItem",
        position: 4,
        name: "About",
        item: "https://spavibe.in/about",
      },
      {
        "@type": "ListItem",
        position: 5,
        name: "Contact",
        item: "https://spavibe.in/contact",
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusiness) }}
      />
      {services.map((service, i) => (
        <script
          key={i}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(service) }}
        />
      ))}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faq) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(website) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }}
      />
    </>
  );
}
