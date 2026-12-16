"use client";
import Link from "next/link";
import { useState } from "react";
import { useCart } from "@/context/CartContext";
import Stars from "./Stars";

export default function ProductCard({ product, featured }) {
  const { addToCart } = useCart();
  const [added, setAdded] = useState(false);

  function handleAdd() {
    addToCart(product.id);
    setAdded(true);
    setTimeout(() => setAdded(false), 1000);
  }

  return (
    <div className={`flex flex-col rounded-xl bg-white p-3 shadow-sm transition hover:-translate-y-1 hover:shadow-lg ${featured ? "lg:col-span-2 lg:flex-row lg:gap-4" : ""}`}>
      <Link href={`/product/${product.id}`} className={featured ? "lg:flex lg:w-1/2 lg:items-center" : ""}>
        <img src={product.image} alt={product.title} className="aspect-square w-full object-contain" />
      </Link>
      <div className="flex flex-1 flex-col justify-center">
        <Link href={`/product/${product.id}`} className={`font-bold hover:text-blue-700 ${featured ? "text-lg lg:text-2xl" : "text-lg"}`}>{product.title}</Link>
        <p className="mb-2 text-lg font-bold">${product.price}</p>
        {featured && (
          <div className="mb-3 space-y-2">
            <Stars rating={product.rating} />
            <p className="text-sm">{product.description}</p>
            <p className="text-sm">Category: {product.category}</p>
          </div>
        )}
        <button onClick={handleAdd} className="mt-auto rounded-lg bg-[#005bb5] py-2 font-semibold text-white hover:bg-[#004690]">
          {added ? "Added ✓" : "Add to Cart"}
        </button>
      </div>
    </div>
  );
}
