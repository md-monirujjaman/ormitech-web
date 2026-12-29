import Link from "next/link";
import { notFound } from "next/navigation";
import BannerSlider from "@/components/storefront/BannerSlider";
import ProductGrid from "@/components/storefront/ProductGrid";
import { fromRoute, getShop, getShopProducts, shopPath } from "@/lib/shop";

export default async function ShopHome({ params }) {
  const slug = fromRoute((await params).slug);
  const [shop, products] = await Promise.all([getShop(slug), getShopProducts(slug)]);
  if (!shop || !products) notFound();
  return (
    <main className="mx-auto max-w-6xl px-5 pt-5 md:px-6 md:pt-8">
      {shop.banners.length > 0 && <BannerSlider banners={shop.banners} />}
      {shop.categories.length > 0 && (
        <nav aria-label="Categories" className="mt-6 flex gap-2 overflow-x-auto pb-1 [scrollbar-width:none]">
          {shop.categories.map(category => (
            <Link key={category} href={`${shopPath(shop.slug, "products")}?category=${encodeURIComponent(category)}`} prefetch={false} className="shrink-0 rounded-full border border-neutral-300 px-4 py-2 text-sm font-semibold hover:border-neutral-900">
              {category}
            </Link>
          ))}
        </nav>
      )}
      <div className="mt-8 flex items-end justify-between gap-4">
        <h1 className="text-2xl font-extrabold tracking-tight">Products</h1>
        {products.total > products.items.length && <Link href={shopPath(shop.slug, "products")} className="text-sm font-bold underline">See all {products.total}</Link>}
      </div>
      <div className="mt-4">
        {products.items.length > 0 ? <ProductGrid slug={shop.slug} items={products.items} /> : <p className="rounded-2xl bg-neutral-100 p-6 text-center text-neutral-600">No products yet.</p>}
      </div>
    </main>
  );
}
