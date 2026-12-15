"use client";

import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { Search, ShoppingCart, CircleUserRound } from "lucide-react";
import { Suspense, useEffect, useState } from "react";
import { useCart } from "@/context/CartContext";

function HeaderInner() {
  const { count } = useCart();
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [query, setQuery] = useState(searchParams.get("q") ?? "");

  // Keep the input in sync when the URL changes (e.g. back button).
  useEffect(() => {
    setQuery(searchParams.get("q") ?? "");
  }, [searchParams]);

  function handleSearch(value: string) {
    setQuery(value);
    const params = new URLSearchParams(searchParams.toString());
    if (value.trim()) params.set("q", value.trim());
    else params.delete("q");
    // Searching always happens on the listing page.
    router.replace(pathname === "/" ? `/?${params.toString()}` : `/?${params.toString()}`, {
      scroll: false,
    });
  }

  return (
    <header className="bg-brand">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-4 px-4 py-4 sm:px-6">
        <Link href="/" className="text-3xl font-bold tracking-tight text-white">
          Logo
        </Link>

        <div className="relative order-3 w-full sm:order-2 sm:mx-auto sm:w-auto sm:flex-1 sm:max-w-xl">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-white/80" />
          <input
            value={query}
            onChange={(event) => handleSearch(event.target.value)}
            type="search"
            placeholder="Search for products..."
            aria-label="Search for products"
            className="w-full rounded-md border border-white/60 bg-brand py-2.5 pl-11 pr-4 text-white placeholder:text-white/80 outline-none focus:border-white focus:bg-white focus:text-brand-navy focus:placeholder:text-slate-400"
          />
        </div>

        <div className="order-2 ml-auto flex items-center gap-3 sm:order-3 sm:ml-0">
          <Link
            href="/cart"
            className="relative flex items-center gap-2 rounded-md bg-brand-navy px-5 py-2.5 font-semibold text-white transition hover:bg-brand-dark"
          >
            <ShoppingCart className="h-5 w-5" />
            Cart
            {count > 0 && (
              <span className="absolute -right-2 -top-2 flex h-6 min-w-6 items-center justify-center rounded-full bg-white px-1 text-xs font-bold text-brand-navy shadow">
                {count}
              </span>
            )}
          </Link>
          <CircleUserRound
            className="h-9 w-9 text-white"
            aria-label="Profile"
          />
        </div>
      </div>
    </header>
  );
}

export default function Header() {
  // useSearchParams needs a Suspense boundary in the App Router.
  return (
    <Suspense fallback={<div className="h-[76px] bg-brand" />}>
      <HeaderInner />
    </Suspense>
  );
}
