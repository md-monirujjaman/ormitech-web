/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { shopPath } from "@/lib/shop";

/** The top of the home page when no offer picture is running: the shop's own logo and name. */
export default function ShopHero({ shop }) {
  return (
    <section className="rounded-3xl bg-neutral-900 px-6 py-10 text-center text-white md:py-14">
      {shop.logoUrl && <img src={shop.logoUrl} alt="" className="mx-auto h-16 w-16 rounded-2xl bg-white object-cover md:h-20 md:w-20" />}
      <h2 className="mt-4 break-words text-3xl font-extrabold tracking-tight md:text-4xl">{shop.name}</h2>
      <p className="mt-2 text-neutral-300">Order online. No account needed.</p>
      <div className="mt-6 flex flex-wrap justify-center gap-3 text-sm font-bold">
        <Link href={shopPath(shop.slug, "products")} prefetch={false} className="rounded-full bg-white px-6 py-3 text-neutral-900">Shop now</Link>
        <Link href={shopPath(shop.slug, "track")} prefetch={false} className="rounded-full border border-white/40 px-6 py-3">Track order</Link>
      </div>
    </section>
  );
}
