import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ProductDetail } from "@/components/product/ProductDetail";
import { ProductGrid } from "@/components/product/ProductGrid";
import { getCategory, getProduct, products } from "@/data/products";
import { SITE } from "@/lib/config";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => products.map((p) => ({ slug: p.slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = getProduct((await params).slug);
  if (!p) return {};
  return { title: p.name, description: `${p.tagline}. ${p.description}`, alternates: { canonical: `/product/${p.slug}` }, openGraph: { title: p.name, description: p.tagline, images: [p.image] } };
}

export default async function ProductPage({ params }: Props) {
  const p = getProduct((await params).slug);
  if (!p) notFound();
  const category = getCategory(p.category)!;
  const related = [...products.filter((x) => x.category === p.category && x.slug !== p.slug), ...products.filter((x) => x.bestseller && x.category !== p.category)].slice(0, 4);
  const jsonLd = {
    "@context": "https://schema.org", "@type": "Product", name: p.name, description: p.description, image: `${SITE.url}${p.image}`, brand: { "@type": "Brand", name: SITE.name },
    offers: p.variants.map((v) => ({ "@type": "Offer", name: v.label, price: v.price, priceCurrency: "INR", availability: `https://schema.org/${p.stock ? "InStock" : "OutOfStock"}`, url: `${SITE.url}/product/${p.slug}` })),
  };
  return (
    <div className="shell pb-16 pt-28">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <nav aria-label="Breadcrumb" className="py-3 text-sm text-mocha">
        <Link href="/" className="hover:underline">Home</Link> / <Link href="/shop" className="hover:underline">Shop</Link> / <Link href={`/shop?category=${category.id}`} className="font-semibold text-cocoa hover:underline">{category.name}</Link>
      </nav>
      <ProductDetail key={p.slug} product={p} />
      <h2 className="mb-6 mt-20 text-3xl sm:text-4xl">Goes well with this</h2>
      <ProductGrid products={related} />
    </div>
  );
}
