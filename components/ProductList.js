"use client";
import { useSearchParams } from "next/navigation";
import { categories, MAX_PRICE, products } from "@/data/products";
import Sidebar from "./Sidebar";
import ProductCard from "./ProductCard";

export default function ProductList() {
  const searchParams = useSearchParams();
  const search = searchParams.get("search") || "";
  const param = searchParams.get("category");
  const category = categories.some((c) => c.toLowerCase() === param) ? param : "all";
  const [low, high] = (searchParams.get("price") || "").split("-");
  const min = Number(low) || 0;
  const max = high ? Number(high) || 0 : MAX_PRICE;

  function updateFilter(key, value) {
    const params = new URLSearchParams(searchParams);
    params.set(key, value);
    window.history.replaceState(null, "", `/?${params}`);
  }

  const filtered = products.filter(
    (p) =>
      p.title.toLowerCase().includes(search.trim().toLowerCase()) &&
      (category === "all" || p.category.toLowerCase() === category) &&
      p.price >= min &&
      p.price <= max
  );

  return (
    <div className="flex flex-col gap-8 md:flex-row">
      <Sidebar category={category} min={min} max={max} updateFilter={updateFilter} />
      <section className="flex-1">
        <h1 className="mb-5 text-3xl font-bold">Product Listing</h1>
        {filtered.length === 0 ? (
          <div className="rounded-xl bg-white p-8 text-center">
            <p className="mb-4">No products match your filters.</p>
            <button onClick={() => window.history.replaceState(null, "", "/")} className="rounded-lg bg-[#005bb5] px-5 py-2 text-white">Clear filters</button>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((p) => (
              <ProductCard key={p.id} product={p} featured={p.id === 8} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
