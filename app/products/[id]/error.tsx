"use client";

import Link from "next/link";

interface ErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function Error({ error, reset }: ErrorProps) {
  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex flex-col items-center justify-center py-24 gap-6">
        <div className="w-16 h-16 rounded-full bg-red-50 flex items-center justify-center">
          <svg
            className="w-8 h-8 text-red-500"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
            />
          </svg>
        </div>

        <div className="text-center space-y-2">
          <h2 className="text-xl font-bold text-[#111827]">
            Product not available
          </h2>
          <p className="text-sm text-[#6B7280] max-w-sm">
            We couldn&apos;t load this product. It may have been removed or there
            was a connection issue.
          </p>
          {error.digest && (
            <p className="text-xs text-[#9CA3AF] font-mono">
              ERR_CODE: {error.digest}
            </p>
          )}
        </div>

        {/* Buttons */}
        <div className="flex items-center gap-3">
          <button
            onClick={reset}
            className="px-6 py-2.5 bg-[#7C3AED] text-white text-sm font-medium rounded-lg hover:bg-[#6D28D9] transition-colors"
          >
            Try again
          </button>
          <Link
            href="/products"
            className="px-6 py-2.5 border border-[#7C3AED] text-[#7C3AED] text-sm font-medium rounded-lg hover:bg-[#EDE9FE] transition-colors"
          >
            Back to Products
          </Link>
        </div>
      </div>
    </main>
  );
}
