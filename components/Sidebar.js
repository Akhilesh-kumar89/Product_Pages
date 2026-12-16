"use client";
import { categories, MAX_PRICE } from "@/data/products";

export default function Sidebar({ category, min, max, updateFilter }) {
  function radios(name) {
    return categories.map((c) => (
      <label key={c} className="flex items-center gap-3 py-1">
        <input type="radio" name={name} checked={category === c.toLowerCase()} onChange={() => updateFilter("category", c.toLowerCase())} className="size-4 accent-blue-500" />
        {c}
      </label>
    ));
  }

  const setPrice = (low, high) => updateFilter("price", `${low}-${high}`);

  return (
    <aside className="w-full shrink-0 space-y-8 md:w-52 lg:w-60">
      <div className="rounded-xl bg-[#0758a8] p-5 text-white">
        <h2 className="mb-4 text-2xl font-bold">Filters</h2>
        <h3 className="mb-2 text-xl font-semibold">Category</h3>
        {radios("category")}

        <h3 className="mb-4 mt-6 text-xl font-semibold">Price</h3>
        <div className="relative h-4">
          <div className="absolute inset-x-0 top-1.5 h-1 rounded bg-white/50" />
          <input type="range" className="range" aria-label="Minimum price" min="0" max={MAX_PRICE} value={min} onChange={(e) => setPrice(Math.min(+e.target.value, max), max)} />
          <input type="range" className="range" aria-label="Maximum price" min="0" max={MAX_PRICE} value={max} onChange={(e) => setPrice(min, Math.max(+e.target.value, min))} />
        </div>
        <div className="mt-2 flex justify-between">
          <span>{min}</span>
          <span>{max}</span>
        </div>
      </div>

      <div className="hidden rounded-xl bg-white p-5 shadow-sm md:block">
        <h3 className="mb-3 text-xl font-bold">Category</h3>
        {radios("category-secondary")}
        <h3 className="mb-2 mt-6 text-lg font-bold">Price</h3>
        <input type="number" aria-label="Maximum price value" min="0" max={MAX_PRICE} value={max} onChange={(e) => setPrice(Math.min(min, +e.target.value), Math.min(+e.target.value, MAX_PRICE))} className="w-full rounded-lg border border-gray-200 px-3 py-2" />
      </div>
    </aside>
  );
}
