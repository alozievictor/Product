import { Skeleton } from "@/components/ui/Skeletons";

function SkeletonCard() {
  return (
    <div className="bg-white rounded-lg border border-[#E5E7EB] overflow-hidden">
      {/* Image placeholder */}
      <Skeleton className="w-full h-48" />

      {/* Card body */}
      <div className="p-4 space-y-3">
        {/* Category badge placeholder */}
        <Skeleton className="w-20 h-5" />

        {/* Title placeholder - two lines */}
        <div className="space-y-1.5">
          <Skeleton className="w-full h-4" />
          <Skeleton className="w-3/4 h-4" />
        </div>

        {/* Rating placeholder */}
        <Skeleton className="w-1/2 h-4" />

        {/* Price placeholder */}
        <Skeleton className="w-1/4 h-5" />
      </div>
    </div>
  );
}

export function ProductGridSkeleton() {
  return (
    <div>
      {/* Search and filter bar skeleton */}
      <div className="flex gap-3 mb-6">
        <Skeleton className="flex-1 h-10" />
        <Skeleton className="w-48 h-10" />
      </div>

      {/* Results count skeleton */}
      <Skeleton className="w-48 h-4 mb-6" />

      {/* Grid skeleton */}
      <div
        className="
          grid gap-6
          grid-cols-1
          sm:grid-cols-2
          lg:grid-cols-4
        "
      >
        {Array.from({ length: 8 }).map((_, index) => (
          <SkeletonCard key={index} />
        ))}
      </div>
    </div>
  );
}
