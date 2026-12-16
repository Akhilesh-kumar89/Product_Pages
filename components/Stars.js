import { Star } from "lucide-react";

export default function Stars({ rating }) {
  return (
    <div className="flex items-center gap-1 text-[#0b3b7a]" aria-label={`Rated ${rating} out of 5`}>
      {[1, 2, 3, 4, 5].map((n) => (
        <Star key={n} size={18} fill={n <= Math.round(rating) ? "currentColor" : "none"} />
      ))}
      <span className="ml-1 text-sm">{rating}</span>
    </div>
  );
}
