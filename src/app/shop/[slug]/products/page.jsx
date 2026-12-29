import Link from "next/link";
import { notFound } from "next/navigation";
import ProductGrid from "@/components/storefront/ProductGrid";
import { fromRoute, getShop, getShopProducts, shopPath } from "@/lib/shop";

export const metadata = { title: "Products" };

export default async function ShopProducts({ params, searchParams }) {
  const slug = fromRoute((await params).slug);
  const query = await searchParams;
  const q = String(query.q ?? "").trim().slice(0, 80);
  const category = String(query.category ?? "").trim().slice(0, 80);
  const page = Math.min(Math.max(Number.parseInt(query.page, 10) || 1, 1), 500);
  const [shop, products] = await Promise.all([getShop(slug), getShopProducts(slug, { page, category, q })]);
  if (!shop || !products) notFound();

  const base = shopPath(shop.slug, "products");
  const link = changes => {
    const next = new URLSearchParams(Object.entries({ q, category, ...changes }).filter(([, value]) => value));
    return next.size ? `${base}?${next}` : base;
  };
  const chip = active => `shrink-0 rounded-full px-4 py-2 text-sm font-semibold ${active ? "bg-neutral-900 text-white" : "border border-neutral-300 hover:border-neutral-900"}`;

  return (
    <main className="mx-auto max-w-6xl px-5 pt-5 md:px-6 md:pt-8">
      <h1 className="text-2xl font-extrabold tracking-tight">{category || "All products"}</h1>
      <form action={base} className="mt-4 flex gap-2">
        {category && <input type="hidden" name="category" value={category} />}
        <input name="q" defaultValue={q} maxLength={80} placeholder="Search products" aria-label="Search products" className="min-w-0 flex-1 rounded-xl bg-neutral-100 px-4 py-3 text-base focus:bg-white focus:outline-none focus:ring-2 focus:ring-neutral-900" />
        <button type="submit" className="rounded-xl bg-neutral-900 px-5 font-bold text-white">Search</button>
      </form>
      {shop.categories.length > 0 && (
        <nav aria-label="Categories" className="mt-4 flex gap-2 overflow-x-auto pb-1 [scrollbar-width:none]">
          <Link href={link({ category: "" })} prefetch={false} className={chip(!category)}>All</Link>
          {shop.categories.map(item => (
            <Link key={item} href={link({ category: item })} prefetch={false} className={chip(item === category)}>{item}</Link>
          ))}
        </nav>
      )}
      <div className="mt-5">
        {products.items.length > 0 ? <ProductGrid slug={shop.slug} items={products.items} /> : <p className="rounded-2xl bg-neutral-100 p-6 text-center text-neutral-600">Nothing matches. Try another word or category.</p>}
      </div>
      {products.pages > 1 && (
        <nav aria-label="Pages" className="mt-8 flex items-center justify-center gap-4 text-sm font-bold">
          {page > 1 && <Link href={link({ page: page - 1 > 1 ? String(page - 1) : "" })} prefetch={false} className="rounded-xl border border-neutral-300 px-4 py-2">Previous</Link>}
          <span className="text-neutral-500">Page {products.page} of {products.pages}</span>
          {page < products.pages && <Link href={link({ page: String(page + 1) })} prefetch={false} className="rounded-xl border border-neutral-300 px-4 py-2">Next</Link>}
        </nav>
      )}
    </main>
  );
}
