import type { Review } from "@/types/product";

interface ReviewCardProps {
  review: Review;
}

export function ReviewCard({ review }: ReviewCardProps) {
  const formattedDate = new Date(review.date).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });

  return (
    <div className="p-4 border border-[#E5E7EB] rounded-lg space-y-3">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-[#EDE9FE] flex items-center justify-center">
            <span className="text-xs font-semibold text-[#7C3AED]">
              {review.reviewerName.charAt(0).toUpperCase()}
            </span>
          </div>
          <div>
            <p className="text-sm font-semibold text-[#111827]">
              {review.reviewerName}
            </p>
            <p className="text-xs text-[#9CA3AF]">{formattedDate}</p>
          </div>
        </div>

        <div className="flex items-center gap-1">
          {Array.from({ length: 5 }).map((_, index) => (
            <span
              key={index}
              className={
                index < review.rating
                  ? "text-amber-400 text-sm"
                  : "text-[#E5E7EB] text-sm"
              }
            >
              ★
            </span>
          ))}
        </div>
      </div>

      <p className="text-sm text-[#6B7280] leading-relaxed">{review.comment}</p>
    </div>
  );
}
