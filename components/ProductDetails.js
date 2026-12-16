"use client";
import Link from "next/link";
import { useState } from "react";
import { useCart } from "@/context/CartContext";
import QuantitySelector from "./QuantitySelector";
import Stars from "./Stars";

export default function ProductDetails({ product }) {
  const { addToCart } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [message, setMessage] = useState("");

  function handleAdd() {
    addToCart(product.id, quantity);
    setMessage(`${quantity} × ${product.title} added to cart.`);
  }

  return (
    <>
      <Link href="/" className="text-blue-700 hover:underline">Back to products</Link>
      <div className="mt-4 grid gap-8 rounded-xl bg-white p-6 shadow-sm md:grid-cols-2">
        <img src={product.image} alt={product.title} className="mx-auto aspect-square w-full max-w-md object-contain" />
        <div className="space-y-4">
          <h1 className="text-3xl font-bold">{product.title}</h1>
          <p className="text-2xl font-bold">${product.price}</p>
          <Stars rating={product.rating} />
          <p>{product.description}</p>
          <p><span className="font-semibold">Category:</span> {product.category}</p>
          <QuantitySelector quantity={quantity} onChange={setQuantity} />
          <button onClick={handleAdd} className="block w-full rounded-lg bg-[#005bb5] py-3 font-semibold text-white hover:bg-[#004690] sm:w-60">Add to Cart</button>
          <p role="status" className="text-green-700">{message}</p>
        </div>
      </div>
    </>
  );
}
