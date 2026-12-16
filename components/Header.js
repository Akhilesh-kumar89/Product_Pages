"use client";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import { Search, ShoppingCart, User } from "lucide-react";
import { useCart } from "@/context/CartContext";

export default function Header() {
  const { count } = useCart();
  const pathname = usePathname();
  const router = useRouter();
  const searchParams = useSearchParams();
  const [text, setText] = useState("");
  const [showProfile, setShowProfile] = useState(false);
  const isHome = pathname === "/";

  // On the home page the URL is the source of truth
  const value = isHome ? searchParams.get("search") || "" : text;

  function handleChange(e) {
    if (!isHome) return setText(e.target.value);
    const params = new URLSearchParams(searchParams);
    if (e.target.value) params.set("search", e.target.value);
    else params.delete("search");
    window.history.replaceState(null, "", `/?${params}`);
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (!isHome) {
      router.push(`/?search=${encodeURIComponent(text)}`);
      setText("");
    }
  }

  return (
    <header className="bg-[#0758a8] text-white">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 py-5 md:flex-nowrap md:px-10">
        <Link href="/" className="text-4xl font-bold">Logo</Link>

        <form onSubmit={handleSubmit} className="order-last flex w-full items-center gap-3 rounded-lg border border-white/40 px-4 py-3 md:order-none md:max-w-md">
          <Search size={20} />
          <input value={value} onChange={handleChange} placeholder="Search for products..." aria-label="Search products" className="w-full bg-transparent outline-none placeholder:text-white/80" />
        </form>

        <div className="relative flex items-center gap-3">
          <Link href="/cart" className="relative flex items-center gap-2 rounded-lg bg-[#022a5e] px-5 py-3 font-semibold hover:bg-[#011d44] md:px-9">
            <ShoppingCart size={20} /> Cart
            {count > 0 && <span className="absolute -right-2 -top-2 min-w-6 rounded-full bg-white px-1 text-center text-sm leading-6 text-[#022a5e]">{count}</span>}
          </Link>
          <button onClick={() => setShowProfile(!showProfile)} aria-label="Profile" className="rounded-full border border-white/40 p-2 hover:bg-white/10">
            <User size={20} />
          </button>
          {showProfile && <p className="absolute right-0 top-full z-10 mt-2 whitespace-nowrap rounded-lg bg-white px-4 py-2 text-sm text-[#0a2148] shadow-lg">Signed in as Guest</p>}
        </div>
      </div>
    </header>
  );
}
