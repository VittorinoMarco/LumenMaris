import { notFound } from "next/navigation";
import { ProductPageClient } from "./ProductPageClient";
import {
  getProductBySlug,
  getRelatedProduct,
  getMainPerfumes,
} from "@/lib/products";
import { JsonLd } from "@/components/seo/JsonLd";
import { productJsonLd, productMeta } from "@/lib/seo";
import type { Metadata } from "next";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  return productMeta(slug);
}

export async function generateStaticParams() {
  return getMainPerfumes().map((p) => ({ slug: p.slug }));
}

export default async function ProductPage({ params }: Props) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  const related = getRelatedProduct(slug);

  if (!product || !getMainPerfumes().some((p) => p.slug === slug)) {
    notFound();
  }

  const jsonLd = productJsonLd(slug);

  return (
    <>
      {jsonLd && <JsonLd data={jsonLd} />}
      <div
        className="px-[var(--lm-section-px)] pb-24 pt-28 md:pt-36"
        data-theme={slug === "thalasi" ? "blush" : "sand"}
      >
        <div className="mx-auto max-w-7xl">
          <ProductPageClient product={product} relatedProduct={related} />
        </div>
      </div>
    </>
  );
}
