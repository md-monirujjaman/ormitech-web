import Link from "next/link";

const field = "min-w-0 rounded-xl bg-white px-3.5 py-2.5 text-base ring-1 ring-neutral-200 focus:outline-none focus:ring-2 focus:ring-neutral-900";

/** Search, category, price range, stock and order of the products. A plain form, so it works before any script loads. */
export default function FilterBar({ action, categories, filters }) {
  const used = Object.values(filters).some(Boolean);
  return (
    <form key={JSON.stringify(filters)} action={action} className="rounded-2xl bg-neutral-100 p-3" role="search" aria-label="Filter products">
      <input name="q" defaultValue={filters.q} maxLength={80} placeholder="Search products" aria-label="Search products" className={`${field} w-full`} />
      <div className="mt-2 grid grid-cols-2 gap-2 md:grid-cols-[1fr_1fr_1fr_1fr_auto]">
        <select name="category" defaultValue={filters.category} aria-label="Type of product" className={field}>
          <option value="">All types</option>
          {categories.map(category => <option key={category} value={category}>{category}</option>)}
        </select>
        <select name="sort" defaultValue={filters.sort} aria-label="Order of products" className={field}>
          <option value="">Newest</option>
          <option value="price_asc">Price: low to high</option>
          <option value="price_desc">Price: high to low</option>
        </select>
        <input name="minPrice" defaultValue={filters.minPrice} inputMode="numeric" pattern="[0-9]*" maxLength={8} placeholder="Min price" aria-label="Lowest price" className={field} />
        <input name="maxPrice" defaultValue={filters.maxPrice} inputMode="numeric" pattern="[0-9]*" maxLength={8} placeholder="Max price" aria-label="Highest price" className={field} />
        <button type="submit" className="col-span-2 rounded-xl bg-neutral-900 px-6 py-2.5 font-bold text-white md:col-span-1">Apply</button>
      </div>
      <div className="mt-2 flex items-center justify-between gap-3 px-1 text-sm font-semibold">
        <label className="flex items-center gap-2">
          <input type="checkbox" name="stock" value="1" defaultChecked={filters.stock === "1"} className="h-4 w-4 accent-neutral-900" />
          In stock only
        </label>
        {used && <Link href={action} prefetch={false} className="underline">Clear</Link>}
      </div>
    </form>
  );
}
