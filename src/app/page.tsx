import Link from "next/link";
import { Suspense } from "react";
import { PackageSearch } from "lucide-react";
import { products } from "@/data/products";
import ProductCard from "@/components/ProductCard";
import Filters from "@/components/Filters";

interface HomeProps {
  searchParams: Promise<{
    category?: string;
    price?: string;
    q?: string;
  }>;
}

/** Parses "0-500" style price params into a max price (defaults to 1000). */
function parseMaxPrice(priceParam?: string): number {
  if (!priceParam) return 1000;
  const parts = priceParam.split("-").map(Number);
  const max = parts.length === 2 ? parts[1] : parts[0];
  return Number.isFinite(max) ? Math.min(Math.max(max, 0), 1000) : 1000;
}

export default async function Home({ searchParams }: HomeProps) {
  const params = await searchParams;
  const category = params.category ?? "all";
  const maxPrice = parseMaxPrice(params.price);
  const query = (params.q ?? "").trim().toLowerCase();

  // Filtering runs against the URL params, so the page is shareable:
  // /?category=electronics&price=0-500&q=phone
  const visibleProducts = products.filter((product) => {
    const matchesCategory =
      category === "all" ||
      product.category.toLowerCase() === category.toLowerCase();
    const matchesPrice = product.price <= maxPrice;
    const matchesSearch =
      query.length === 0 ||
      product.title.toLowerCase().includes(query) ||
      product.brand.toLowerCase().includes(query);
    return matchesCategory && matchesPrice && matchesSearch;
  });

  return (
    <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
      <div className="grid gap-8 lg:grid-cols-[280px_1fr]">
        <Suspense fallback={<div className="h-96 rounded-2xl bg-brand" />}>
          <Filters activeCategory={category} maxPrice={maxPrice} />
        </Suspense>

        <section>
          <h1 className="text-3xl font-bold text-brand-navy sm:text-4xl">
            Product Listing
          </h1>
          <p className="mt-2 text-slate-500">
            {visibleProducts.length}{" "}
            {visibleProducts.length === 1 ? "product" : "products"} found
          </p>

          {visibleProducts.length === 0 ? (
            <div className="mt-8 flex flex-col items-center rounded-2xl bg-white px-6 py-16 text-center shadow-sm ring-1 ring-slate-100">
              <PackageSearch className="h-12 w-12 text-brand" />
              <h2 className="mt-4 text-xl font-semibold text-brand-navy">
                No products found
              </h2>
              <p className="mt-2 max-w-sm text-slate-500">
                Nothing matches the current search and filters. Try a
                different keyword or widen the price range.
              </p>
              <Link
                href="/"
                className="mt-5 rounded-md bg-brand px-5 py-2.5 font-semibold text-white transition hover:bg-brand-dark"
              >
                Clear all filters
              </Link>
            </div>
          ) : (
            <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
              {visibleProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </section>
      </div>
    </main>
  );
}
