"use client";

import { useRouter, useSearchParams, usePathname } from "next/navigation";
import { useCallback } from "react";
import type { Category } from "@/types/product";

interface FilterBarProps {
  categories: Category[];
  defaultValue?: string;
}

export function FilterBar({ categories, defaultValue = "" }: FilterBarProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const handleFilter = useCallback(
    (category: string) => {
      const params = new URLSearchParams(searchParams.toString());

      if (category) {
        params.set("category", category);
        params.set("page", "1");
      } else {
        params.delete("category");
      }

      router.push(`${pathname}?${params.toString()}`);
    },
    [searchParams, router, pathname],
  );

  return (
    <div className="relative">
      <select
        defaultValue={defaultValue}
        onChange={(e) => handleFilter(e.target.value)}
        className="
          w-full sm:w-48 px-4 py-2.5 pr-10
          text-sm text-[#111827]
          bg-white border border-[#E5E7EB]
          rounded-lg outline-none appearance-none
          focus:border-[#7C3AED] focus:ring-2 focus:ring-[#EDE9FE]
          transition-all duration-200
          cursor-pointer
        "
      >
        <option value="">All Categories</option>
        {categories.map((category) => (
          <option key={category.slug} value={category.slug}>
            {category.name}
          </option>
        ))}
      </select>

      {/* Custom dropdown arrow */}
      <div className="absolute inset-y-0 right-3 flex items-center pointer-events-none">
        <svg
          className="w-4 h-4 text-[#9CA3AF]"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M19 9l-7 7-7-7"
          />
        </svg>
      </div>
    </div>
  );
}
