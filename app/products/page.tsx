import { Suspense } from "react";
import { getProducts, getCategories } from "@/lib/api";
import { ProductsClient } from "@/components/features/ProductsClient";
import { ProductGridSkeleton } from "@/components/features/ProductGridSkeleton";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Products",
  description: "Browse and discover products from our full catalog",
};

export default async function ProductsPage() {
  const [initialData, categories] = await Promise.all([
    getProducts({ page: 1 }),
    getCategories(),
  ]);

  return (
    <main className="w-full flex justify-center items-center mx-auto px-4 sm:px-2 lg:px-8">
      <div className="w-[95%] md:w-[85%] py-3.5">
        <Suspense fallback={<ProductGridSkeleton />}>
          <ProductsClient categories={categories} initialData={initialData} />
        </Suspense>
      </div>
    </main>
  );
}
