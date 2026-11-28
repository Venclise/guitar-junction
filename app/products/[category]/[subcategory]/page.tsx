import ProductCard from "@/components/products/ProductCard";
import type { Metadata } from "next";

const baseUrl = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://www.guitarjunction.pk"
).replace(/\/$/, "");

const slugToCategory = (slug?: string) => {
  if (!slug) return "";
  return slug
    .replace(/-/g, " ")
    .replace(/\b\w/g, (char) => char.toUpperCase());
};

export async function generateStaticParams() {
  return [
    { category: "acoustic-guitars", subcategory: "dreadnought" },
    { category: "acoustic-guitars", subcategory: "electro-acoustic" },
    { category: "acoustic-guitars", subcategory: "parlor-travel" },
    { category: "acoustic-guitars", subcategory: "12-string-acoustic" },
    { category: "electric-guitars", subcategory: "solid-body" },
    { category: "electric-guitars", subcategory: "semi-hollow-body" },
    { category: "electric-guitars", subcategory: "hollow-body" },
    { category: "electric-guitars", subcategory: "extended-range-electric" },
    { category: "classical-guitars", subcategory: "nylon-string" },
    { category: "classical-guitars", subcategory: "flamenco-guitars" },
    { category: "classical-guitars", subcategory: "electro-classical" },
    { category: "classical-guitars", subcategory: "student-classical" },
    { category: "bass-guitars", subcategory: "4-string-bass" },
    { category: "bass-guitars", subcategory: "5-string-bass" },
    { category: "bass-guitars", subcategory: "acoustic-bass" },
    { category: "bass-guitars", subcategory: "fretless-bass" },
    { category: "accessories", subcategory: "strings-picks" },
    { category: "accessories", subcategory: "amps-pedals" },
    { category: "accessories", subcategory: "cases-gig-bags" },
    { category: "accessories", subcategory: "straps-capos-tuners" },
    { category: "accessories", subcategory: "cables-stands" },
  ];
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ category?: string; subcategory?: string }>;
}): Promise<Metadata> {
  const { category, subcategory } = await params;

  const formattedCategory = slugToCategory(category);
  const formattedSubCategory = slugToCategory(subcategory);

  const location = "Lahore, Pakistan";
  const brandName = "Guitar Junction";
  const activeLabel = formattedSubCategory || formattedCategory;
  const path = subcategory ? `${category}/${subcategory}` : `${category}`;
  const pageUrl = `${baseUrl}/products/${path}`;

  const pageTitle = subcategory
    ? `Buy ${formattedSubCategory} in Lahore | ${brandName}`
    : `Buy ${formattedCategory} Online in Lahore | ${brandName}`;

  const description = `Shop authentic ${activeLabel} at ${brandName} in ${location}. Quality guitars and guitar accessories with nationwide delivery across Pakistan.`;

  return {
    title: pageTitle,
    description,
    alternates: {
      canonical: pageUrl,
    },
    openGraph: {
      title: pageTitle,
      description,
      url: pageUrl,
      siteName: brandName,
      images: [
        {
          url: "/hero3.jpg",
          width: 1200,
          height: 630,
          alt: `Buy ${activeLabel} at ${brandName} Lahore`,
        },
      ],
      locale: "en_PK",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: pageTitle,
      description,
      images: ["/hero3.jpg"],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
      },
    },
    keywords: [
      `${activeLabel} price in Pakistan`,
      `${activeLabel} in Lahore`,
      `${formattedCategory} shop in Lahore`,
      "Guitar Junction Lahore",
      "buy guitars online Pakistan",
      "guitar shop Gulberg Lahore",
      "guitar accessories Pakistan",
    ],
  };
}

export default async function Page({
  params,
}: {
  params: Promise<{ category?: string; subcategory?: string }>;
}) {
  const { category, subcategory } = await params;

  const formattedCategory = slugToCategory(category);
  const formattedSubCategory = slugToCategory(subcategory);
  const activeLabel = formattedSubCategory || formattedCategory;
  const path = subcategory ? `${category}/${subcategory}` : `${category}`;
  const pageUrl = `${baseUrl}/products/${path}`;

  const query = new URLSearchParams();
  if (formattedCategory) query.set("category", formattedCategory);
  if (formattedSubCategory) query.set("subcategory", formattedSubCategory);

  const res = await fetch(`${baseUrl}/api/products?${query.toString()}`, {
    next: { revalidate: 3600 },
  });

  if (!res.ok) {
    return <p className="text-center py-20">Failed to fetch products</p>;
  }

  const data = await res.json();

  const collectionSchema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: `${activeLabel} | Guitar Junction Lahore`,
    url: pageUrl,
    description: `Browse ${activeLabel} at Guitar Junction in Lahore with delivery across Pakistan.`,
    provider: {
      "@type": "MusicStore",
      name: "Guitar Junction",
      telephone: "+923028125679",
      address: {
        "@type": "PostalAddress",
        streetAddress: "Main Boulevard, Gulberg III",
        addressLocality: "Lahore",
        addressRegion: "Punjab",
        postalCode: "54660",
        addressCountry: "PK",
      },
    },
  };

  const breadcrumbItems = [
    {
      "@type": "ListItem",
      position: 1,
      name: "Home",
      item: baseUrl,
    },
    {
      "@type": "ListItem",
      position: 2,
      name: formattedCategory,
      item: `${baseUrl}/products/${category}`,
    },
  ];

  if (subcategory) {
    breadcrumbItems.push({
      "@type": "ListItem",
      position: 3,
      name: formattedSubCategory,
      item: pageUrl,
    });
  }

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: breadcrumbItems,
  };

  return (
    <div className="mt-24 p-5">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([collectionSchema, breadcrumbSchema]),
        }}
      />

      <h1 className="text-2xl lg:text-4xl font-bold uppercase tracking-wide">
        Shop {activeLabel}
      </h1>

      {data.length === 0 ? (
        <p className="text-center text-gray-500 py-20">
          No products found in this category.
        </p>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-1 gap-y-2 py-10">
          {data.map((product: any) => (
            <ProductCard data={product} key={product._id} />
          ))}
        </div>
      )}
    </div>
  );
}