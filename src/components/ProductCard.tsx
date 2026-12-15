import Image from "next/image";
import Link from "next/link";
import type { Product } from "@/data/products";
import AddToCartButton from "@/components/AddToCartButton";
import Stars from "@/components/Stars";

export default function ProductCard({ product }: { product: Product }) {
  return (
    <article className="flex flex-col rounded-xl bg-white p-4 shadow-sm ring-1 ring-slate-100 transition hover:shadow-md">
      <Link href={`/product/${product.id}`} className="block">
        <div className="relative aspect-square overflow-hidden rounded-lg bg-white">
          <Image
            src={product.images[0]}
            alt={product.title}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-contain p-2"
          />
        </div>
        <h3 className="mt-3 text-lg font-semibold leading-snug text-brand-navy">
          {product.title}
        </h3>
      </Link>

      <p className="mt-1 text-lg font-bold text-brand-navy">
        ${product.price}
      </p>
      <div className="mt-1">
        <Stars rating={product.rating} />
      </div>

      <AddToCartButton product={product} className="mt-3 w-full" />
    </article>
  );
}
