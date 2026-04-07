import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getProductById } from "@/lib/api";
import { Badge } from "@/components/ui/Badge";
import { ReviewCard } from "@/components/features/ReviewCard";
import type { Metadata } from "next";

interface ProductDetailPageProps {
  params: Promise<{ id: string }>;
}

export async function generateMetadata({
  params,
}: ProductDetailPageProps): Promise<Metadata> {
  const { id } = await params;
  const product = await getProductById(Number(id));

  return {
    title: product.title,
    description: product.description,
    openGraph: {
      title: product.title,
      description: product.description,
      images: [{ url: product.thumbnail }],
    },
  };
}

export default async function ProductDetailPage({
  params,
}: ProductDetailPageProps) {
  const { id } = await params;
  const product = await getProductById(Number(id));

  if (!product) notFound();

  const hasDiscount = product.discountPercentage > 0;
  const originalPrice = hasDiscount
    ? (product.price / (1 - product.discountPercentage / 100)).toFixed(2)
    : null;

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 text-sm text-[#9CA3AF] mb-8">
        <Link href="/" className="hover:text-[#7C3AED] transition-colors">
          Home
        </Link>
        <span>/</span>
        <Link
          href="/products"
          className="hover:text-[#7C3AED] transition-colors"
        >
          Products
        </Link>
        <span>/</span>
        <span className="text-[#111827] font-medium truncate max-w-xs">
          {product.title}
        </span>
      </nav>

      {/* Main Detail Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Left Column — Image Gallery */}
        <div className="space-y-4">
          <div className="relative w-full h-96 bg-[#F9FAFB] rounded-lg overflow-hidden">
            <Image
              src={product.images[0]}
              alt={product.title}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-contain"
            />
          </div>

          <div className="flex gap-3 overflow-x-auto pb-2">
            {product.images.map((image, index) => (
              <div
                key={index}
                className="relative shrink-0 w-20 h-20 bg-[#F9FAFB] rounded-md overflow-hidden border border-[#E5E7EB] hover:border-[#7C3AED] transition-colors"
              >
                <Image
                  src={image}
                  alt={`${product.title} view ${index + 1}`}
                  fill
                  sizes="80px"
                  className="object-cover"
                />
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-5">
          
          <Badge label={product.category} variant="category" />

          <h1 className="text-3xl font-bold text-[#111827] leading-tight">
            {product.title}
          </h1>

          <div className="flex items-center gap-2">
            <div className="flex items-center gap-0.5">
              {Array.from({ length: 5 }).map((_, index) => (
                <span
                  key={index}
                  className={
                    index < Math.round(product.rating)
                      ? "text-amber-400"
                      : "text-[#E5E7EB]"
                  }
                >
                  ★
                </span>
              ))}
            </div>
            <span className="text-sm font-medium text-[#111827]">
              {product.rating.toFixed(1)}
            </span>
            <span className="text-sm text-[#6B7280]">
              ({product.reviews.length} reviews)
            </span>
          </div>

          {/* Price */}
          <div className="flex items-center gap-3">
            <span className="text-4xl font-bold text-[#7C3AED]">
              ${product.price.toFixed(2)}
            </span>
            {hasDiscount && (
              <>
                <span className="text-lg text-[#9CA3AF] line-through">
                  ${originalPrice}
                </span>
                <Badge
                  label={`-${Math.round(product.discountPercentage)}% OFF`}
                  variant="discount"
                />
              </>
            )}
          </div>

          {/* Stock Status */}
          <div>
            <Badge label={product.availabilityStatus} variant="stock" />
          </div>

          {/* Description */}
          <p className="text-[#6B7280] leading-relaxed">
            {product.description}
          </p>

          {/* Divider */}
          <hr className="border-[#E5E7EB]" />

          {/* Metadata Grid */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-xs text-[#9CA3AF] uppercase tracking-wide">
                Brand
              </p>
              <p className="text-sm font-medium text-[#111827] mt-0.5">
                {product.brand}
              </p>
            </div>
            <div>
              <p className="text-xs text-[#9CA3AF] uppercase tracking-wide">
                SKU
              </p>
              <p className="text-sm font-medium text-[#111827] mt-0.5">
                {product.sku}
              </p>
            </div>
            <div>
              <p className="text-xs text-[#9CA3AF] uppercase tracking-wide">
                Warranty
              </p>
              <p className="text-sm font-medium text-[#111827] mt-0.5">
                {product.warrantyInformation}
              </p>
            </div>
            <div>
              <p className="text-xs text-[#9CA3AF] uppercase tracking-wide">
                Shipping
              </p>
              <p className="text-sm font-medium text-[#111827] mt-0.5">
                {product.shippingInformation}
              </p>
            </div>
          </div>

          {/* Tags */}
          <div className="flex flex-wrap gap-2">
            {product.tags.map((tag) => (
              <span
                key={tag}
                className="px-3 py-1 text-xs text-[#6B7280] bg-[#F9FAFB] border border-[#E5E7EB] rounded-full"
              >
                #{tag}
              </span>
            ))}
          </div>

          {/* Action Buttons */}
          <div className="flex gap-3 pt-2">
            <button className="flex-1 py-3 px-6 bg-[#7C3AED] text-white text-sm font-medium rounded-lg hover:bg-[#6D28D9] transition-colors">
              Add to Selection
            </button>
            <button className="flex-1 py-3 px-6 border border-[#7C3AED] text-[#7C3AED] text-sm font-medium rounded-lg hover:bg-[#EDE9FE] transition-colors">
              Save to Project
            </button>
          </div>
        </div>
      </div>

      {/* Reviews Section */}
      <div className="mt-16">
        <div className="mb-6">
          <h2 className="text-2xl font-bold text-[#111827]">
            Customer Reviews
          </h2>
          <p className="text-sm text-[#6B7280] mt-1">
            Insights from verified buyers
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {product.reviews.map((review, index) => (
            <ReviewCard key={index} review={review} />
          ))}
        </div>
      </div>
    </main>
  );
}
