import Link from "next/link";
import { notFound } from "next/navigation";
import FilterBar from "@/components/storefront/FilterBar";
import ProductGrid from "@/components/storefront/ProductGrid";
import { fromRoute, getShop, getShopProducts, shopPath } from "@/lib/shop";
import { shopFilters } from "@/lib/shopFilters.mjs";

export const metadata = { title: "Products" };

export default async function ShopProducts({ params, searchParams }) {
  const slug = fromRoute((await params).slug);
  const query = await searchParams;
  const filters = shopFilters(query);
  const { category } = filters;
  const page = Math.min(Math.max(Number.parseInt(query.page, 10) || 1, 1), 500);
  const [shop, products] = await Promise.all([getShop(slug), getShopProducts(slug, { page, ...filters })]);
  if (!shop || !products) notFound();

  const base = shopPath(shop.slug, "products");
  const link = changes => {
    const next = new URLSearchParams(Object.entries({ ...filters, ...changes }).filter(([, value]) => value));
    return next.size ? `${base}?${next}` : base;
  };

  return (
    <main className="mx-auto max-w-6xl px-5 pt-5 md:px-6 md:pt-8">
      <h1 className="text-2xl font-extrabold tracking-tight">{category || "All products"}</h1>
      <div className="mt-4">
        <FilterBar action={base} categories={shop.categories} filters={filters} />
      </div>
      <p className="mt-4 text-sm font-semibold text-neutral-500">{products.total} {products.total === 1 ? "product" : "products"}</p>
      <div className="mt-3">
        {products.items.length > 0 ? <ProductGrid slug={shop.slug} items={products.items} /> : <p className="rounded-2xl bg-neutral-100 p-6 text-center text-neutral-600">Nothing matches. Try changing or clearing the filters.</p>}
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
