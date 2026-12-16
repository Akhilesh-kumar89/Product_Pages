import { Minus, Plus } from "lucide-react";

export default function QuantitySelector({ quantity, onChange }) {
  return (
    <div className="inline-flex items-center rounded-lg border border-gray-300 bg-white">
      <button onClick={() => onChange(quantity - 1)} disabled={quantity <= 1} aria-label="Decrease quantity" className="p-3 disabled:opacity-30"><Minus size={16} /></button>
      <span className="w-10 text-center font-semibold">{quantity}</span>
      <button onClick={() => onChange(quantity + 1)} aria-label="Increase quantity" className="p-3"><Plus size={16} /></button>
    </div>
  );
}
