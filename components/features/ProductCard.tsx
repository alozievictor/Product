import Image from "next/image";
import Link from "next/link";
import { Badge } from "@/components/ui/Badge";
import type { Product } from "@/types/product";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  return (
    <Link
      href={`/products/${product.id}`}
      className="group block bg-white rounded-lg border border-[#E5E7EB] hover:border-[#7C3AED] hover:shadow-lg transition-all duration-200"
    >
      <div className="relative w-full h-48 bg-[#F9FAFB] rounded-t-lg overflow-hidden">
        {product.discountPercentage > 0 && (
          <div className="absolute top-2 left-2 z-10">
            <Badge
              label={`-${Math.round(product.discountPercentage)}% OFF`}
              variant="discount"
            />
          </div>
        )}
        <Image
          src={product.thumbnail}
          alt={product.title}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 25vw"
          className="object-contain group-hover:scale-105 transition-transform duration-200"
        />
      </div>
      <div className="p-4 space-y-2">
        <Badge label={product.category} variant="category" />
        <h3 className="text-sm font-semibold text-[#111827] line-clamp-2 leading-snug">
          {product.title}
        </h3>
        <div className="flex items-center gap-1">
          <span className="text-amber-400 text-sm">★</span>
          <span className="text-sm font-medium text-[#111827]">
            {product.rating.toFixed(1)}
          </span>
          <span className="text-xs text-[#6B7280]">
            ({product.reviews.length} reviews)
          </span>
        </div>
        <p className="text-lg font-bold text-[#7C3AED]">
          ${product.price.toFixed(2)}
        </p>
      </div>
    </Link>
  );
}
