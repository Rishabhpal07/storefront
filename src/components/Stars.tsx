import { Star } from "lucide-react";

/** Renders a 0–5 star rating, filled up to the nearest whole star. */
export default function Stars({ rating }: { rating: number }) {
  return (
    <span
      className="flex items-center gap-0.5"
      aria-label={`Rated ${rating} out of 5`}
    >
      {Array.from({ length: 5 }, (_, index) => (
        <Star
          key={index}
          className={
            index < Math.round(rating)
              ? "h-4 w-4 fill-brand text-brand"
              : "h-4 w-4 text-slate-300"
          }
        />
      ))}
      <span className="ml-1 text-sm text-slate-500">{rating.toFixed(1)}</span>
    </span>
  );
}
