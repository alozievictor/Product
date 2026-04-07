import { ProductCard } from "@/components/features/ProductCard";
import type { Product } from "@/types/product";

interface ProductGridProps {
  products: Product[];
}

export function ProductGrid({ products }: ProductGridProps) {
  if (products.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-24 gap-4">
        <div className="w-16 h-16 rounded-full bg-[#EDE9FE] flex items-center justify-center">
          <span className="text-2xl">🔍</span>
        </div>
        <div className="text-center space-y-1">
          <h3 className="text-lg font-semibold text-[#111827]">
            No products found
          </h3>
          <p className="text-sm text-[#6B7280]">
            Try adjusting your search or filter to find what you are looking for
          </p>
        </div>
      </div>
    );
  }

  return (
    <div
      className="
        grid gap-6
        grid-cols-1
        sm:grid-cols-2
        lg:grid-cols-4
      "
    >
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}
