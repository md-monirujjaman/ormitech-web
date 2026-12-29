import { cookies } from "next/headers";
import { notFound } from "next/navigation";
import CartPage from "@/components/storefront/CartPage";
import { fromRoute, getShop } from "@/lib/shop";

export const metadata = { title: "Your cart" };

export default async function Page({ params }) {
  const shop = await getShop(fromRoute((await params).slug));
  if (!shop) notFound();
  return <CartPage slug={shop.slug} chat={(await cookies()).get("shop_chat")?.value ?? null} />;
}
