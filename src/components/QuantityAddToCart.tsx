"use client";

import { useState } from "react";
import { Minus, Plus } from "lucide-react";
import type { Product } from "@/data/products";
import AddToCartButton from "@/components/AddToCartButton";

/** Quantity selector paired with the add-to-cart button on the detail page. */
export default function QuantityAddToCart({ product }: { product: Product }) {
  const [quantity, setQuantity] = useState(1);

  return (
    <div className="mt-6 flex flex-wrap items-center gap-4">
      <div className="flex items-center rounded-md ring-1 ring-slate-300">
        <button
          type="button"
          onClick={() => setQuantity((value) => Math.max(1, value - 1))}
          aria-label="Decrease quantity"
          className="flex h-11 w-11 items-center justify-center text-brand-navy transition hover:bg-slate-50"
        >
          <Minus className="h-4 w-4" />
        </button>
        <span className="w-10 text-center font-semibold text-brand-navy">
          {quantity}
        </span>
        <button
          type="button"
          onClick={() => setQuantity((value) => Math.min(10, value + 1))}
          aria-label="Increase quantity"
          className="flex h-11 w-11 items-center justify-center text-brand-navy transition hover:bg-slate-50"
        >
          <Plus className="h-4 w-4" />
        </button>
      </div>

      <AddToCartButton
        product={product}
        quantity={quantity}
        className="min-w-48 flex-1 px-8 py-3 text-base sm:flex-none"
      />
    </div>
  );
}
