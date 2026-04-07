"use client";

import { useSearchParams } from "next/navigation";
import { useQuery } from "@tanstack/react-query";
import { SearchBar } from "@/components/features/SearchBar";
import { FilterBar } from "@/components/features/FilterBar";
import { ProductGrid } from "@/components/features/ProductGrid";
import { Pagination } from "@/components/features/Pagination";
import { ProductGridSkeleton } from "@/components/features/ProductGridSkeleton";
import { getProducts } from "@/lib/api";
import type { Category, ProductsResponse } from "@/types/product";

interface ProductsClientProps {
  categories: Category[];
  initialData: ProductsResponse;
}

export function ProductsClient({
  categories,
  initialData,
}: ProductsClientProps) {
  const searchParams = useSearchParams();

  const search = searchParams.get("search") ?? "";
  const category = searchParams.get("category") ?? "";
  const page = Number(searchParams.get("page") ?? "1");

  const { data, isLoading, isFetching } = useQuery({
    queryKey: ["products", search, category, page],
    queryFn: () => getProducts({ search, category, page }),
    initialData: !search && !category && page === 1 ? initialData : undefined,
    placeholderData: (previousData) => previousData,
  });

  if (isLoading) {
    return <ProductGridSkeleton />;
  }

  const products = data?.products ?? [];
  const total = data?.total ?? 0;

  return (
    <div className="w-full">

      <div className="flex flex-col sm:flex-row gap-10 my-8">
        <SearchBar defaultValue={search} />
        <FilterBar categories={categories} defaultValue={category} />
      </div>

      <ProductGrid products={products} />

      <Pagination total={total} limit={20} currentPage={page} />
    </div>
  );
}
