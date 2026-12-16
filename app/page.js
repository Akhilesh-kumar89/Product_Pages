import { Suspense } from "react";
import ProductList from "@/components/ProductList";

export default function HomePage() {
  return (
    <Suspense fallback={<p>Loading products...</p>}>
      <ProductList />
    </Suspense>
  );
}
