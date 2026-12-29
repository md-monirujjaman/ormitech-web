import { notFound } from "next/navigation";
import { ShopFooter, ShopHeader } from "@/components/storefront/ShopChrome";
import { fromRoute, getShop } from "@/lib/shop";

// Hidden from search engines for now: the business has not asked to be listed.
export async function generateMetadata({ params }) {
  const shop = await getShop(fromRoute((await params).slug)).catch(() => null);
  const robots = { index: false, follow: false };
  if (!shop) return { title: { absolute: "Shop not found" }, robots };
  return {
    title: { default: shop.name, template: `%s | ${shop.name}` },
    description: `Shop from ${shop.name}`,
    robots,
    openGraph: { title: shop.name, siteName: shop.name, type: "website", ...(shop.banners[0] ? { images: [shop.banners[0].image] } : {}) }
  };
}

export default async function ShopLayout({ children, params }) {
  const shop = await getShop(fromRoute((await params).slug));
  if (!shop) notFound();
  return (
    <div className="flex min-h-screen flex-col bg-white text-neutral-900">
      <ShopHeader shop={shop} />
      <div className="flex-1">{children}</div>
      <ShopFooter shop={shop} />
    </div>
  );
}
