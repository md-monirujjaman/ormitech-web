import { notFound } from "next/navigation";
import ShopTrack from "@/components/storefront/ShopTrack";
import { fromRoute, getShop } from "@/lib/shop";

export const metadata = { title: "Track order" };

export default async function TrackPage({ params }) {
  const shop = await getShop(fromRoute((await params).slug));
  if (!shop) notFound();
  return (
    <main className="mx-auto max-w-xl px-5 pt-8 md:pt-12">
      <h1 className="text-2xl font-extrabold tracking-tight">Track your order</h1>
      <p className="mt-2 text-neutral-600">Enter the order number from your bill and the phone number you ordered with.</p>
      <div className="mt-5">
        <ShopTrack slug={shop.slug} />
      </div>
    </main>
  );
}
