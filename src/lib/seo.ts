import type { Metadata } from "next";
import { getMainPerfumes, getProductBySlug, type Product } from "@/lib/products";

export const siteUrl = "https://lumenmaris.it";
export const siteName = "Lumen Maris";

export const seoDescription =
  "Lumen Maris è profumeria artistica: profumi all'acqua di mare affinati sei mesi a 35 metri nel Tirreno. Underwater parfum e underwater parfume. Saracenum e Thalasi, Calabria.";

export const seoKeywords = [
  "Lumen Maris",
  "Lumen maris",
  "profumi all'acqua di mare",
  "profumo all'acqua di mare",
  "profumeria artistica",
  "underwater parfum",
  "underwater parfume",
  "profumi Calabria",
  "affinamento sottomarino",
  "Saracenum",
  "Thalasi",
  "profumi di nicchia",
  "San Nicola Arcella",
];

export function absoluteUrl(path = "/"): string {
  return new URL(path, siteUrl).toString();
}

export const defaultOgImage = {
  url: "/hero-poster.jpg",
  width: 1920,
  height: 1080,
  alt: "Lumen Maris, underwater parfum nel mare della Calabria",
};

export function pageMeta({
  title,
  description,
  path,
  images,
  index = true,
}: {
  title: string;
  description: string;
  path: string;
  images?: NonNullable<Metadata["openGraph"]>["images"];
  index?: boolean;
}): Metadata {
  const url = absoluteUrl(path);
  return {
    title,
    description,
    keywords: seoKeywords,
    alternates: { canonical: path },
    robots: index
      ? { index: true, follow: true }
      : { index: false, follow: false },
    openGraph: {
      type: "website",
      locale: "it_IT",
      url,
      siteName,
      title: `${title} | ${siteName}`,
      description,
      images: images ?? [defaultOgImage],
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | ${siteName}`,
      description,
      images: ["/hero-poster.jpg"],
    },
  };
}

export const rootMetadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Lumen Maris | Profumi all'acqua di mare",
    template: "%s | Lumen Maris",
  },
  description: seoDescription,
  keywords: seoKeywords,
  applicationName: siteName,
  authors: [{ name: siteName, url: siteUrl }],
  creator: siteName,
  publisher: siteName,
  category: "Profumeria artistica",
  alternates: { canonical: "/" },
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
  openGraph: {
    type: "website",
    locale: "it_IT",
    url: siteUrl,
    siteName,
    title: "Lumen Maris | Profumi all'acqua di mare",
    description: seoDescription,
    images: [defaultOgImage],
  },
  twitter: {
    card: "summary_large_image",
    title: "Lumen Maris | Profumi all'acqua di mare",
    description: seoDescription,
    images: ["/hero-poster.jpg"],
  },
};

function organization() {
  return {
    "@type": "Organization",
    "@id": `${siteUrl}/#organization`,
    name: siteName,
    url: siteUrl,
    logo: absoluteUrl("/LogoLumenMaris.png"),
    description: seoDescription,
    slogan: "Underwater parfum",
    areaServed: "IT",
    address: {
      "@type": "PostalAddress",
      addressLocality: "San Nicola Arcella",
      addressRegion: "Calabria",
      addressCountry: "IT",
    },
    knowsAbout: [
      "Profumi all'acqua di mare",
      "Profumeria artistica",
      "Underwater parfum",
      "Affinamento sottomarino",
    ],
  };
}

function productNode(product: Product) {
  const path = `/profumi/${product.slug}`;
  return {
    "@type": "Product",
    "@id": `${absoluteUrl(path)}#product`,
    name: product.name,
    description: product.description,
    sku: product.slug,
    category: "Profumeria artistica",
    brand: { "@type": "Brand", name: siteName },
    image: absoluteUrl(product.image),
    url: absoluteUrl(path),
    offers: {
      "@type": "Offer",
      url: absoluteUrl(path),
      priceCurrency: "EUR",
      price: product.price.toFixed(2),
      availability: "https://schema.org/PreOrder",
      itemCondition: "https://schema.org/NewCondition",
      seller: { "@id": `${siteUrl}/#organization` },
    },
  };
}

export function homeJsonLd() {
  const products = getMainPerfumes();
  return {
    "@context": "https://schema.org",
    "@graph": [
      organization(),
      {
        "@type": "WebSite",
        "@id": `${siteUrl}/#website`,
        url: siteUrl,
        name: siteName,
        description: seoDescription,
        inLanguage: "it-IT",
        publisher: { "@id": `${siteUrl}/#organization` },
      },
      {
        "@type": "ItemList",
        "@id": `${siteUrl}/#collezione`,
        name: "Profumi all'acqua di mare Lumen Maris",
        itemListElement: products.map((product, index) => ({
          "@type": "ListItem",
          position: index + 1,
          url: absoluteUrl(`/profumi/${product.slug}`),
          name: product.name,
        })),
      },
    ],
  };
}

export function productJsonLd(slug: string) {
  const product = getProductBySlug(slug);
  if (!product) return null;
  const path = `/profumi/${product.slug}`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      organization(),
      productNode(product),
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: siteUrl },
          { "@type": "ListItem", position: 2, name: "Profumi all'acqua di mare", item: absoluteUrl("/profumi") },
          { "@type": "ListItem", position: 3, name: product.name, item: absoluteUrl(path) },
        ],
      },
    ],
  };
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function productMeta(slug: string): Metadata {
  const product = getProductBySlug(slug);
  if (!product) return {};
  const title =
    slug === "saracenum"
      ? "Saracenum, profumo all'acqua di mare"
      : "Thalasi, profumo all'acqua di mare";
  const description =
    slug === "saracenum"
      ? "Saracenum di Lumen Maris: underwater parfum maschile, profumo all'acqua di mare affinato a 35 metri. Bergamotto, limone, vetiver, oud. Profumeria artistica."
      : "Thalasi di Lumen Maris: underwater parfum femminile, profumo all'acqua di mare affinato a 35 metri. Bergamotto, rosa, iris, vaniglia. Profumeria artistica.";
  return pageMeta({
    title,
    description,
    path: `/profumi/${slug}`,
    images: [{ url: product.image, alt: `${product.name}, profumo all'acqua di mare Lumen Maris` }],
  });
}
