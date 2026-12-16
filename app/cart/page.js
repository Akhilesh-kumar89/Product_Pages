"use client";
import Link from "next/link";
import { Trash2 } from "lucide-react";
import QuantitySelector from "@/components/QuantitySelector";
import { useCart } from "@/context/CartContext";
import { products } from "@/data/products";

export default function CartPage() {
  const { cart, loaded, updateQuantity, removeFromCart } = useCart();
  if (!loaded) return <p>Loading cart...</p>;

  if (cart.length === 0) {
    return (
      <div className="rounded-xl bg-white p-10 text-center">
        <h1 className="mb-4 text-2xl font-bold">Your cart is empty</h1>
        <Link href="/" className="inline-block rounded-lg bg-[#005bb5] px-6 py-2 text-white">Continue shopping</Link>
      </div>
    );
  }

  const items = cart.map((i) => ({ ...products.find((p) => p.id === i.id), quantity: i.quantity }));
  const subtotal = items.reduce((sum, i) => sum + i.price * i.quantity, 0);

  return (
    <>
      <h1 className="mb-5 text-3xl font-bold">Your Cart</h1>
      <div className="grid gap-6 lg:grid-cols-[1fr_300px]">
        <ul className="space-y-4">
          {items.map((item) => (
            <li key={item.id} className="flex flex-wrap items-center gap-4 rounded-xl bg-white p-4 shadow-sm">
              <img src={item.image} alt={item.title} className="size-20 object-contain" />
              <div className="min-w-32 flex-1">
                <Link href={`/product/${item.id}`} className="font-bold hover:text-blue-700">{item.title}</Link>
                <p>${item.price}</p>
              </div>
              <QuantitySelector quantity={item.quantity} onChange={(q) => updateQuantity(item.id, q)} />
              <button onClick={() => removeFromCart(item.id)} aria-label={`Remove ${item.title}`} className="p-2 text-red-600 hover:text-red-800"><Trash2 size={20} /></button>
            </li>
          ))}
        </ul>
        <div className="h-fit space-y-3 rounded-xl bg-white p-5 shadow-sm">
          <h2 className="text-xl font-bold">Price Summary</h2>
          <p className="flex justify-between"><span>Subtotal</span><span>${subtotal}</span></p>
          <p className="flex justify-between"><span>Shipping</span><span>Free</span></p>
          <p className="flex justify-between border-t pt-3 text-lg font-bold"><span>Total</span><span>${subtotal}</span></p>
        </div>
      </div>
    </>
  );
}
