import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { getProductById, products } from "@/data/products";
import ProductGallery from "@/components/ProductGallery";
import QuantityAddToCart from "@/components/QuantityAddToCart";
import Stars from "@/components/Stars";

interface ProductPageProps {
  params: Promise<{ id: string }>;
}

// Pre-render a static page for every product in the catalogue.
export function generateStaticParams() {
  return products.map((product) => ({ id: String(product.id) }));
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { id } = await params;
  const product = getProductById(Number(id));

  if (!product) notFound();

  return (
    <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
      <Link
        href="/"
        className="inline-flex items-center gap-2 font-medium text-brand transition hover:text-brand-dark"
      >
        <ArrowLeft className="h-4 w-4" /> Back to products
      </Link>

      <article className="mt-6 grid gap-10 rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-100 sm:p-8 lg:grid-cols-2">
        <ProductGallery images={product.images} title={product.title} />

        <div>
          <h1 className="text-3xl font-bold text-brand-navy sm:text-4xl">
            {product.title}
          </h1>
          <p className="mt-3 text-3xl font-bold text-brand-navy">
            ${product.price}
          </p>
          <div className="mt-3">
            <Stars rating={product.rating} />
          </div>

          <p className="mt-5 leading-relaxed text-slate-600">
            {product.description}
          </p>

          <dl className="mt-6 space-y-2 text-slate-600">
            <div className="flex gap-2">
              <dt className="font-semibold text-brand-navy">Category</dt>
              <dd>{product.category}</dd>
            </div>
            <div className="flex gap-2">
              <dt className="font-semibold text-brand-navy">Brand</dt>
              <dd>{product.brand}</dd>
            </div>
          </dl>

          <QuantityAddToCart product={product} />
        </div>
      </article>

      <section className="mt-8 rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-100 sm:p-8">
        <h2 className="text-2xl font-bold text-brand-navy">Reviews</h2>
        <ul className="mt-5 space-y-5">
          {product.reviews.map((review, index) => (
            <li
              key={`${review.author}-${index}`}
              className="border-b border-slate-100 pb-5 last:border-0 last:pb-0"
            >
              <div className="flex flex-wrap items-center gap-3">
                <span className="font-semibold text-brand-navy">
                  {review.author}
                </span>
                <Stars rating={review.rating} />
              </div>
              <p className="mt-2 text-slate-600">{review.comment}</p>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
