import { ProductGridSkeleton } from "@/components/features/ProductGridSkeleton";

export default function Loading() {
  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8 space-y-3">
        <div className="flex items-center gap-2">
          <div className="shimmer w-12 h-4 rounded-md" />
          <div className="shimmer w-2 h-4 rounded-md" />
          <div className="shimmer w-20 h-4 rounded-md" />
        </div>
        <div className="shimmer w-36 h-8 rounded-md" />
        <div className="shimmer w-48 h-4 rounded-md" />
      </div>

      <ProductGridSkeleton />
    </main>
  );
}
