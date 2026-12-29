import { notFound } from "next/navigation";
import ShopTrack from "@/components/storefront/ShopTrack";
import { fromRoute, getShop } from "@/lib/shop";

export const metadata = { title: "Track order" };

export default async function TrackPage({ params }) {
  const shop = await getShop(fromRoute((await params).slug));
  if (!shop) notFound();
  return (
    <main className="mx-auto max-w-2xl px-5 pt-6 md:px-6 md:pt-10">
      <ShopTrack slug={shop.slug} />
    </main>
  );
}
