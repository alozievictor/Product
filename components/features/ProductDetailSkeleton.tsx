import { Skeleton } from "@/components/ui/Skeletons";

export function ProductDetailSkeleton() {
  return (
    <div>
      {/* Breadcrumb skeleton */}
      <div className="flex items-center gap-2 mb-8">
        <Skeleton className="w-12 h-4" />
        <Skeleton className="w-2 h-4" />
        <Skeleton className="w-20 h-4" />
        <Skeleton className="w-2 h-4" />
        <Skeleton className="w-32 h-4" />
      </div>

      {/* Main detail section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Left column — image gallery */}
        <div className="space-y-4">
          {/* Main image */}
          <Skeleton className="w-full h-96 rounded-lg" />

          {/* Thumbnail row */}
          <div className="flex gap-3">
            {Array.from({ length: 4 }).map((_, index) => (
              <Skeleton key={index} className="w-20 h-20 rounded-md" />
            ))}
          </div>
        </div>

        {/* Right column — product info */}
        <div className="space-y-5">
          {/* Category badge */}
          <Skeleton className="w-24 h-5" />

          {/* Title */}
          <div className="space-y-2">
            <Skeleton className="w-full h-8" />
            <Skeleton className="w-3/4 h-8" />
          </div>

          {/* Rating row */}
          <Skeleton className="w-48 h-5" />

          {/* Price */}
          <div className="flex items-center gap-4">
            <Skeleton className="w-32 h-9" />
            <Skeleton className="w-24 h-6" />
            <Skeleton className="w-20 h-6" />
          </div>

          {/* Stock status */}
          <Skeleton className="w-24 h-6" />

          {/* Description */}
          <div className="space-y-2">
            <Skeleton className="w-full h-4" />
            <Skeleton className="w-full h-4" />
            <Skeleton className="w-full h-4" />
            <Skeleton className="w-2/3 h-4" />
          </div>

          {/* Divider */}
          <Skeleton className="w-full h-px" />

          {/* Metadata grid */}
          <div className="grid grid-cols-2 gap-4">
            {Array.from({ length: 4 }).map((_, index) => (
              <div key={index} className="space-y-1">
                <Skeleton className="w-16 h-3" />
                <Skeleton className="w-28 h-5" />
              </div>
            ))}
          </div>

          {/* Tags */}
          <div className="flex gap-2">
            {Array.from({ length: 3 }).map((_, index) => (
              <Skeleton key={index} className="w-20 h-6 rounded-full" />
            ))}
          </div>

          {/* Action buttons */}
          <div className="flex gap-3 pt-2">
            <Skeleton className="flex-1 h-11 rounded-lg" />
            <Skeleton className="flex-1 h-11 rounded-lg" />
          </div>
        </div>
      </div>

      {/* Reviews section skeleton */}
      <div className="mt-16 space-y-6">
        {/* Section heading */}
        <div className="space-y-1">
          <Skeleton className="w-48 h-7" />
          <Skeleton className="w-64 h-4" />
        </div>

        {/* Review cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {Array.from({ length: 3 }).map((_, index) => (
            <div
              key={index}
              className="p-4 border border-[#E5E7EB] rounded-lg space-y-3"
            >
              <div className="flex items-center justify-between">
                <Skeleton className="w-28 h-5" />
                <Skeleton className="w-20 h-4" />
              </div>
              <Skeleton className="w-24 h-4" />
              <div className="space-y-1.5">
                <Skeleton className="w-full h-4" />
                <Skeleton className="w-full h-4" />
                <Skeleton className="w-3/4 h-4" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
