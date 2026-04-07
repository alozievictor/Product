"use client";

import { useRouter, useSearchParams, usePathname } from "next/navigation";
import { useCallback } from "react";
import { useDebounce } from "@/hooks/useDebounce";

interface SearchBarProps {
  defaultValue?: string;
}

export function SearchBar({ defaultValue = "" }: SearchBarProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const handleSearch = useCallback(
    (term: string) => {
      const params = new URLSearchParams(searchParams.toString());

      if (term) {
        params.set("search", term);
        params.set("page", "1");
      } else {
        params.delete("search");
      }

      router.push(`${pathname}?${params.toString()}`);
    },
    [searchParams, router, pathname],
  );

  const debouncedSearch = useDebounce(handleSearch, 300);

  return (
    <div className="relative flex-1">
      <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none">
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
            d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
          />
        </svg>
      </div>
      <input
        type="text"
        placeholder="Search products"
        defaultValue={defaultValue}
        onChange={(e) => debouncedSearch(e.target.value)}
        className="
          w-full pl-10 pr-4 py-3
          text-sm text-[#111827]
          bg-white border border-[#E5E7EB]
          rounded-lg outline-none
          focus:border-[#7C3AED] focus:ring-2 focus:ring-[#EDE9FE]
          transition-all duration-200
          placeholder:text-[#9CA3AF]
        "
      />
    </div>
  );
}
