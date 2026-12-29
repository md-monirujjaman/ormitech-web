import { cookies } from "next/headers";
import { notFound } from "next/navigation";
import ProductPage from "@/components/storefront/ProductPage";
import { fromRoute, getShop, getShopProductToken } from "@/lib/shop";
import { getStorefrontProduct } from "@/lib/storefront";

export const dynamic = "force-dynamic";

/** The product, through the visitor's chat link when they came from one (so an order goes back to that chat), else through the shop. */
async function load(params) {
  const { slug, code } = await params;
  const shop = await getShop(fromRoute(slug));
  if (!shop) return null;
  const wanted = fromRoute(code).toLowerCase();
  const chat = (await cookies()).get("shop_chat")?.value;
  if (chat) {
    const product = await getStorefrontProduct(chat).catch(() => null);
    if (product && product.shopSlug === shop.slug && product.code.toLowerCase() === wanted) return { shop, token: chat, product };
  }
  const token = await getShopProductToken(shop.slug, fromRoute(code));
  const product = token ? await getStorefrontProduct(token) : null;
  return product ? { shop, token, product } : null;
}

export async function generateMetadata({ params }) {
  const found = await load(params).catch(() => null);
  const robots = { index: false, follow: false };
  if (!found) return { title: "Product not found", robots };
  const { product } = found;
  const description = (product.description || `${product.name} - ${product.businessName}`).slice(0, 160);
  return {
    title: product.name,
    description,
    robots,
    openGraph: { title: product.name, description, type: "website", siteName: product.businessName, ...(product.images[0] ? { images: [product.images[0]] } : {}) }
  };
}

export default async function Page({ params }) {
  const found = await load(params);
  if (!found) notFound();
  return <ProductPage key={found.token} token={found.token} product={found.product} shop={found.shop} />;
}
