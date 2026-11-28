import RecommendProducts from "@/components/products/RecommendedProducts";
import SingleProduct from "@/components/products/SingleProduct";
import type { Metadata } from "next";

const baseUrl = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://www.guitarjunction.pk"
).replace(/\/$/, "");

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;

  const res = await fetch(`${baseUrl}/api/products/${slug}`, {
    cache: "no-store",
  });

  if (!res.ok) {
    return {
      title: "Product Not Found | Guitar Junction Lahore",
    };
  }

  const product = await res.json();

  const storeLocation = "Lahore, Pakistan";
  const brandName = "Guitar Junction";
  const productUrl = `${baseUrl}/products/item/${slug}`;
  const productTitle = `${product.title} Price in Pakistan | ${brandName} Lahore`;
  const cleanDescription = (product.description || "").replace(/<[^>]*>?/gm, "");
  const productDescription = `${cleanDescription.slice(0, 150)}... Buy ${product.title} at the best price in ${storeLocation}. Authentic guitars and accessories with delivery across Pakistan.`;

  const primaryImage =
    Array.isArray(product.image) && product.image.length > 0
      ? product.image[0]
      : `${baseUrl}/hero3.jpg`;

  return {
    title: productTitle,
    description: productDescription,
    alternates: {
      canonical: productUrl,
    },
    openGraph: {
      title: productTitle,
      description: productDescription,
      url: productUrl,
      siteName: brandName,
      images: [
        {
          url: primaryImage,
          width: 1200,
          height: 630,
          alt: `Buy ${product.title} at ${brandName} Lahore`,
        },
      ],
      locale: "en_PK",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: productTitle,
      description: productDescription,
      images: [primaryImage],
    },
    keywords: [
      `${product.title} price in Pakistan`,
      `${product.title} Lahore`,
      `buy ${product.title} online Pakistan`,
      "Guitar Junction Lahore",
      "guitar shop Lahore",
      "guitars and accessories Gulberg Lahore",
      "authentic guitars Pakistan",
    ],
  };
}

export default async function Page({ params }: Props) {
  const { slug } = await params;

  const res = await fetch(`${baseUrl}/api/products/${slug}`, {
    cache: "no-store",
  });

  if (!res.ok) {
    throw new Error("Failed to fetch the product");
  }

  const product = await res.json();

  const recommendres = await fetch(
    `${baseUrl}/api/products/related?category=${encodeURIComponent(
      product.category
    )}&productId=${product._id}&sort=newest&limit=6`,
    { cache: "no-store" }
  );

  let data = [];
  if (recommendres.ok) {
    data = await recommendres.json();
  }

  const cleanDescription = (product.description || "").replace(/<[^>]*>?/gm, "");
  const productUrl = `${baseUrl}/products/item/${slug}`;
  const primaryImage =
    Array.isArray(product.image) && product.image.length > 0
      ? product.image[0]
      : `${baseUrl}/hero3.jpg`;

  const productSchema = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.title,
    image: product.image || [primaryImage],
    description: cleanDescription,
    category: product.category,
    brand: {
      "@type": "Brand",
      name: product.brand || "Guitar Junction",
    },
    offers: {
      "@type": "Offer",
      url: productUrl,
      priceCurrency: "PKR",
      price: product.price,
      itemCondition: "https://schema.org/NewCondition",
      availability: "https://schema.org/InStock",
      seller: {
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
    },
  };

  return (
    <div className="py-20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(productSchema),
        }}
      />

      <SingleProduct product={product} />

      {data.length > 0 && <RecommendProducts data={data} />}
    </div>
  );
}