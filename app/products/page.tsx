import ProductsGrid from "@/components/products/ProductsGrid";
import React from "react";
import { Metadata } from "next";

const baseUrl = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://www.guitarjunction.pk"
).replace(/\/$/, "");

export const metadata: Metadata = {
  title: "Acoustic, Electric, Classical & Bass Guitars | Guitar Accessories Lahore",

  description:
    "Browse the complete Guitar Junction collection in Lahore. Shop acoustic, classical, electric, and bass guitars alongside amps, strings, pedals, and guitar accessories with nationwide delivery across Pakistan.",

  alternates: {
    canonical: `${baseUrl}/products`,
  },

  openGraph: {
    title: "Shop Guitars & Guitar Accessories | Guitar Junction Lahore",
    description:
      "Explore acoustic, classical, electric, and bass guitars plus amps, strings, and accessories. Delivered across Lahore and all of Pakistan.",
    url: `${baseUrl}/products`,
    siteName: "Guitar Junction",
    images: [
      {
        url: "/hero3.jpg",
        width: 1200,
        height: 630,
        alt: "Guitar Junction guitar and accessories collection in Lahore",
      },
    ],
    locale: "en_PK",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "Shop Guitars & Accessories Online | Guitar Junction Lahore",
    description:
      "Upgrade your tone with our exclusive range of acoustic, electric, classical, and bass guitars plus accessories in Lahore, Pakistan.",
    images: ["/hero3.jpg"],
  },

  keywords: [
    "buy guitars online Pakistan",
    "guitar shop in Lahore",
    "Guitar Junction Lahore",
    "classical guitars Lahore",
    "acoustic guitars Pakistan",
    "electric guitar shop Lahore",
    "bass guitars Pakistan",
    "guitar accessories Lahore",
    "best guitar shop Gulberg Lahore",
  ],
};

export default function Page() {
  return (
    <div>
      <ProductsGrid />
    </div>
  );
}