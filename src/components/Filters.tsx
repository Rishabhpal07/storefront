"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { categories } from "@/data/products";

interface Props {
  activeCategory: string;
  maxPrice: number;
}

/**
 * Filter sidebar. Every change is written to the URL search params
 * (category, price=0-1000) so a filtered view can be shared or bookmarked.
 */
export default function Filters({ activeCategory, maxPrice }: Props) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  function updateParams(changes: Record<string, string | null>) {
    const params = new URLSearchParams(searchParams.toString());
    for (const [key, value] of Object.entries(changes)) {
      if (value === null) params.delete(key);
      else params.set(key, value);
    }
    router.replace(`${pathname}?${params.toString()}`, { scroll: false });
  }

  function handleCategory(category: string) {
    updateParams({
      category: category === "All" ? null : category.toLowerCase(),
    });
  }

  function handlePrice(value: number) {
    // Stored as a range, e.g. price=0-500, to keep the URL explicit.
    updateParams({ price: value >= 1000 ? null : `0-${value}` });
  }

  return (
    <aside className="h-fit rounded-2xl bg-brand p-6 text-white lg:sticky lg:top-6">
      <h2 className="text-2xl font-bold">Filters</h2>

      <fieldset className="mt-6">
        <legend className="text-lg font-semibold">Category</legend>
        <div className="mt-3 space-y-2.5">
          {categories.map((category) => {
            const isActive =
              activeCategory.toLowerCase() === category.toLowerCase();
            return (
              <label
                key={category}
                className="flex cursor-pointer items-center gap-3 text-white/90 hover:text-white"
              >
                <input
                  type="radio"
                  name="category"
                  value={category}
                  checked={isActive}
                  onChange={() => handleCategory(category)}
                  className="h-4 w-4 accent-white"
                />
                {category}
              </label>
            );
          })}
        </div>
      </fieldset>

      <div className="mt-8">
        <label htmlFor="price" className="text-lg font-semibold">
          Price
        </label>
        <input
          id="price"
          type="range"
          min={0}
          max={1000}
          step={10}
          value={maxPrice}
          onChange={(event) => handlePrice(Number(event.target.value))}
          className="mt-3 w-full cursor-pointer"
        />
        <div className="mt-1 flex justify-between text-sm text-white/90">
          <span>0</span>
          <span>{maxPrice}</span>
        </div>
        <p className="mt-2 text-sm text-white/80">
          Showing products up to ${maxPrice}
        </p>
      </div>
    </aside>
  );
}
