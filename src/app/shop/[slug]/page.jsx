import Link from "next/link";
import { notFound } from "next/navigation";
import BannerSlider from "@/components/storefront/BannerSlider";
import FilterBar from "@/components/storefront/FilterBar";
import ShopHero from "@/components/storefront/ShopHero";
import ProductGrid from "@/components/storefront/ProductGrid";
import { fromRoute, getShop, getShopProducts, shopPath } from "@/lib/shop";
import { shopFilters } from "@/lib/shopFilters.mjs";

export default async function ShopHome({ params }) {
  const slug = fromRoute((await params).slug);
  const [shop, products] = await Promise.all([getShop(slug), getShopProducts(slug)]);
  if (!shop || !products) notFound();
  return (
    <main className="mx-auto max-w-6xl px-5 pt-5 md:px-6 md:pt-8">
      {shop.banners.length > 0 ? <BannerSlider banners={shop.banners} /> : <ShopHero shop={shop} />}
      <div className="mt-6">
        <FilterBar action={shopPath(shop.slug, "products")} categories={shop.categories} filters={shopFilters({})} />
      </div>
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
