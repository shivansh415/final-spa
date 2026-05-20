import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, DM_Sans } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import BottomNav from "@/components/BottomNav";
import MobileBookingBar from "@/components/MobileBookingBar";
import WhatsAppBubble from "@/components/WhatsAppBubble";
import StructuredData from "@/components/StructuredData";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
  preload: true,
  fallback: ["Georgia", "serif"],
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-dm-sans",
  display: "swap",
  preload: true,
  fallback: ["Helvetica Neue", "Arial", "sans-serif"],
});

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#FAF6F0' },
    { media: '(prefers-color-scheme: dark)', color: '#2C2416' },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL("https://spavibe.in"),

  title: {
    default: "Spa Vibes Indore | Best Luxury Spa & Body Massage Centre in Indore",
    template: "%s | Spa Vibes Indore",
  },

  description:
    "Experience Indore's most trusted luxury spa. Expert therapists, premium treatments — Swedish massage, deep tissue, couples spa & more. Book today at +91-97555-00377. Located near Choithram Circle, Indore, MP.",

  keywords: [
    "spa in indore",
    "best spa in indore",
    "best spa indore",
    "luxury spa indore",
    "massage centre indore",
    "body massage indore",
    "swedish massage indore",
    "deep tissue massage indore",
    "couples spa indore",
    "couple spa indore",
    "spa near me indore",
    "spa vibes indore",
    "wellness centre indore",
    "relaxation spa indore",
    "full body massage indore",
    "aromatherapy indore",
    "thai massage indore",
    "spa packages indore",
    "premium spa indore",
    "day spa indore",
  ],

  authors: [{ name: "Spa Vibes", url: "https://spavibe.in" }],
  creator: "Spa Vibes",
  publisher: "Spa Vibes",

  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://spavibe.in",
    siteName: "Spa Vibes Indore",
    title: "Spa Vibes Indore | Best Luxury Spa & Body Massage in Indore",
    description:
      "Indore's most trusted luxury spa. Swedish massage, deep tissue, couples spa & more. Book today!",
    images: [
      {
        url: "/images/og-image.png",
        width: 1200,
        height: 630,
        alt: "Spa Vibes Indore – Luxury Spa & Massage Centre",
        type: "image/png",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Spa Vibes Indore | Luxury Spa & Massage",
    description:
      "Indore's most trusted luxury spa experience. Book your session today.",
    images: ["/images/og-image.png"],
  },

  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      noimageindex: false,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },

  alternates: {
    canonical: "https://spavibe.in",
    languages: {
      "en-IN": "https://spavibe.in",
    },
  },

  verification: {
    google: "YOUR_GOOGLE_SEARCH_CONSOLE_ID",
  },

  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "Spa Vibes",
  },

  formatDetection: {
    telephone: true,
    email: true,
    address: true,
  },

  category: "health",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-IN" className={`${cormorant.variable} ${dmSans.variable}`}>
      <head>
        {/* DNS Prefetch for external resources */}
        <link rel="dns-prefetch" href="//fonts.googleapis.com" />
        <link rel="dns-prefetch" href="//www.google-analytics.com" />
        <link rel="dns-prefetch" href="//wa.me" />

        {/* Preconnect */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />

        {/* Manifest */}
        <link rel="manifest" href="/manifest.json" />
      </head>
      <body
        className="bg-cream text-dark font-[var(--font-dm-sans)] antialiased"
        suppressHydrationWarning
      >
        {/* Skip to main content — accessibility */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-0 focus:left-0 focus:z-[9999] focus:bg-[#C9A96E] focus:text-white focus:px-4 focus:py-2 focus:text-sm focus:font-semibold"
        >
          Skip to main content
        </a>

        <Header />
        <main id="main-content">{children}</main>
        <Footer />
        <BottomNav />
        <MobileBookingBar />
        <WhatsAppBubble />
        <StructuredData />
      </body>
    </html>
  );
}
