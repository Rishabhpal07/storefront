"use client";

import Image from "next/image";
import Link from "next/link";
import { Minus, Plus, ShoppingCart, Trash2 } from "lucide-react";
import { useCart } from "@/context/CartContext";

const FREE_SHIPPING_THRESHOLD = 1000;
const SHIPPING_FEE = 90;

export default function CartPage() {
  const { items, subtotal, updateQuantity, removeItem, clearCart } = useCart();

  const shipping =
    items.length === 0 || subtotal >= FREE_SHIPPING_THRESHOLD
      ? 0
      : SHIPPING_FEE;
  const total = subtotal + shipping;

  if (items.length === 0) {
    return (
      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
        <h1 className="text-3xl font-bold text-brand-navy sm:text-4xl">
          Your Cart
        </h1>
        <div className="mt-8 flex flex-col items-center rounded-2xl bg-white px-6 py-16 text-center shadow-sm ring-1 ring-slate-100">
          <ShoppingCart className="h-12 w-12 text-brand" />
          <h2 className="mt-4 text-xl font-semibold text-brand-navy">
            Your cart is empty
          </h2>
          <p className="mt-2 max-w-sm text-slate-500">
            Add some products from the listing and they will show up here.
          </p>
          <Link
            href="/"
            className="mt-5 rounded-md bg-brand px-5 py-2.5 font-semibold text-white transition hover:bg-brand-dark"
          >
            Browse products
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
      <h1 className="text-3xl font-bold text-brand-navy sm:text-4xl">
        Your Cart
      </h1>

      <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_360px]">
        <section className="space-y-4">
          {items.map(({ product, quantity }) => (
            <article
              key={product.id}
              className="flex flex-col gap-4 rounded-2xl bg-white p-4 shadow-sm ring-1 ring-slate-100 sm:flex-row sm:items-center"
            >
              <Link
                href={`/product/${product.id}`}
                className="relative h-24 w-24 shrink-0 overflow-hidden rounded-lg bg-white ring-1 ring-slate-100"
              >
                <Image
                  src={product.images[0]}
                  alt={product.title}
                  fill
                  sizes="96px"
                  className="object-contain p-1.5"
                />
              </Link>

              <div className="min-w-0 flex-1">
                <Link
                  href={`/product/${product.id}`}
                  className="text-lg font-semibold text-brand-navy hover:text-brand"
                >
                  {product.title}
                </Link>
                <p className="mt-0.5 text-sm text-slate-500">
                  {product.category} · {product.brand}
                </p>
                <p className="mt-1 font-semibold text-brand-navy">
                  ${product.price}
                </p>
              </div>

              <div className="flex items-center gap-4">
                <div className="flex items-center rounded-md ring-1 ring-slate-300">
                  <button
                    type="button"
                    onClick={() =>
                      updateQuantity(product.id, quantity - 1)
                    }
                    aria-label={`Decrease quantity of ${product.title}`}
                    className="flex h-10 w-10 items-center justify-center text-brand-navy transition hover:bg-slate-50"
                  >
                    <Minus className="h-4 w-4" />
                  </button>
                  <span className="w-9 text-center font-semibold text-brand-navy">
                    {quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      updateQuantity(product.id, quantity + 1)
                    }
                    aria-label={`Increase quantity of ${product.title}`}
                    className="flex h-10 w-10 items-center justify-center text-brand-navy transition hover:bg-slate-50"
                  >
                    <Plus className="h-4 w-4" />
                  </button>
                </div>

                <p className="w-20 text-right font-bold text-brand-navy">
                  ${product.price * quantity}
                </p>

                <button
                  type="button"
                  onClick={() => removeItem(product.id)}
                  aria-label={`Remove ${product.title} from cart`}
                  className="flex h-10 w-10 items-center justify-center rounded-md text-red-600 transition hover:bg-red-50"
                >
                  <Trash2 className="h-5 w-5" />
                </button>
              </div>
            </article>
          ))}

          <button
            type="button"
            onClick={clearCart}
            className="text-sm font-medium text-slate-500 underline-offset-4 transition hover:text-red-600 hover:underline"
          >
            Clear cart
          </button>
        </section>

        <aside className="h-fit rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-100 lg:sticky lg:top-6">
          <h2 className="text-xl font-bold text-brand-navy">Price Summary</h2>
          <dl className="mt-4 space-y-3 text-slate-600">
            <div className="flex justify-between">
              <dt>Subtotal</dt>
              <dd className="font-semibold text-brand-navy">${subtotal}</dd>
            </div>
            <div className="flex justify-between">
              <dt>Shipping</dt>
              <dd className="font-semibold text-brand-navy">
                {shipping === 0 ? "Free" : `$${shipping}`}
              </dd>
            </div>
            <div className="flex justify-between border-t border-slate-100 pt-3 text-lg">
              <dt className="font-bold text-brand-navy">Total</dt>
              <dd className="font-bold text-brand-navy">${total}</dd>
            </div>
          </dl>
          <p className="mt-3 text-sm text-slate-500">
            Free shipping on orders over ${FREE_SHIPPING_THRESHOLD}.
          </p>
          <button
            type="button"
            className="mt-5 w-full rounded-md bg-brand px-5 py-3 font-semibold text-white transition hover:bg-brand-dark"
          >
            Proceed to Checkout
          </button>
        </aside>
      </div>
    </main>
  );
}
