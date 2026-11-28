import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toast";
import Header from "@/components/ui/Header";
import Footer from "@/components/Footer";
import ChatBtn from "@/components/ChatBtn";
import { Suspense } from "react";

const geist = Geist({
  variable: "--font-sans",
  subsets: ["latin"],
});

const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://www.guitarjunction.pk"
).replace(/\/$/, "");

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default:
      "Guitar Junction | Buy Acoustic, Classical, Electric & Bass Guitars in Lahore, Pakistan",
    template: "%s | Guitar Junction",
  },
  description:
    "Shop acoustic, classical, electric, and bass guitars, amplifiers, pedals, strings, and guitar accessories at Guitar Junction in Lahore with nationwide delivery across Pakistan.",
  keywords: [
    "Guitar Junction",
    "buy guitar in Lahore",
    "guitar shop Lahore",
    "acoustic guitars Pakistan",
    "electric guitars Lahore",
    "classical guitars Pakistan",
    "bass guitars Lahore",
    "guitar accessories Pakistan",
    "guitar strings and amps Lahore",
  ],
  applicationName: "Guitar Junction",
  alternates: {
    canonical: SITE_URL,
  },
  icons: {
    icon: [
      { url: "/favicon/favicon.ico", sizes: "any" },
      { url: "/favicon/favicon.svg", type: "image/svg+xml" },
    ],
    shortcut: "/favicon/favicon.ico",
  },
  openGraph: {
    type: "website",
    siteName: "Guitar Junction",
    url: SITE_URL,
    locale: "en_PK",
    title:
      "Guitar Junction | Buy Acoustic, Classical, Electric & Bass Guitars in Lahore, Pakistan",
    description:
      "Explore acoustic, classical, electric, and bass guitars, amps, pedals, and guitar accessories in Lahore with fast nationwide shipping across Pakistan.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Guitar Junction | Guitars & Guitar Accessories in Lahore, Pakistan",
    description:
      "Shop acoustic, electric, classical, and bass guitars plus amps, strings, and accessories at Guitar Junction Lahore with delivery across Pakistan.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

const musicStoreJsonLd = {
  "@context": "https://schema.org",
  "@type": "MusicStore",
  "@id": `${SITE_URL}/#organization`,
  name: "Guitar Junction",
  url: SITE_URL,
  logo: `${SITE_URL}/favicon/favicon.svg`,
  description:
    "Dedicated guitar store in Lahore, Pakistan offering acoustic, classical, electric, and bass guitars, amplifiers, effects pedals, strings, and guitar accessories with nationwide delivery.",
  currenciesAccepted: "PKR",
  priceRange: "$$",
  areaServed: [
    {
      "@type": "City",
      name: "Lahore",
    },
    {
      "@type": "Country",
      name: "Pakistan",
    },
  ],
  address: {
    "@type": "PostalAddress",
    streetAddress: "Main Boulevard, Gulberg III",
    addressLocality: "Lahore",
    addressRegion: "Punjab",
    postalCode: "54660",
    addressCountry: "PK",
  },
  telephone: "+923028125679",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${geist.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(musicStoreJsonLd),
          }}
        />

        <Suspense fallback={null}>
          <Header />
        </Suspense>
        <Suspense fallback={null}>
          <ChatBtn />
        </Suspense>

        <main className="flex-1">{children}</main>
        <Footer />
        <Toaster />
      </body>
    </html>
  );
}