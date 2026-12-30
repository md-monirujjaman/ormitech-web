/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { shopPath } from "@/lib/shop";
import { formatPrice } from "@/lib/storefront";

export default function ProductGrid({ slug, items }) {
  return (
    <ul className="grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-5 lg:grid-cols-4">
      {items.map(item => {
        const off = item.salePrice !== null && item.price > 0 ? Math.round((1 - item.salePrice / item.price) * 100) : 0;
        return (
          <li key={item.code}>
            {/* No prefetch: a page of 24 cards must not ask the server for 24 product pages. */}
            <Link href={shopPath(slug, "product", item.code)} prefetch={false} className="group flex h-full flex-col rounded-2xl border border-neutral-200 bg-white p-2 transition hover:-translate-y-0.5 hover:border-neutral-900 hover:shadow-lg">
              <span className="relative block overflow-hidden rounded-xl bg-neutral-50">
                {item.image ? (
                  <img src={item.image} alt="" loading="lazy" decoding="async" className="aspect-square w-full object-contain transition duration-300 group-hover:scale-[1.03]" />
                ) : (
                  <span className="flex aspect-square w-full items-center justify-center text-xs text-neutral-400">No picture</span>
                )}
                {off > 0 && <span className="absolute left-2 top-2 rounded-full bg-red-600 px-2 py-0.5 text-xs font-bold text-white">−{off}%</span>}
                {!item.inStock && <span className="absolute inset-x-0 bottom-0 bg-neutral-900/80 py-1 text-center text-xs font-semibold text-white">Out of stock</span>}
              </span>
              <span className="mt-2 line-clamp-2 px-1 text-sm font-semibold leading-snug md:text-[15px]">{item.name}</span>
              {item.inStock && item.stockLeft ? <span className="px-1 pt-1 text-xs font-semibold text-amber-700">Only {item.stockLeft} left</span> : null}
              <span className="mt-auto flex items-baseline gap-2 px-1 pb-1 pt-1.5 font-extrabold">
                {formatPrice(item.currency, item.salePrice ?? item.price)}
                {item.salePrice !== null && <span className="text-xs font-normal text-neutral-400 line-through">{formatPrice(item.currency, item.price)}</span>}
              </span>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
