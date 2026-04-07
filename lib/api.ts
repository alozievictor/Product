import type {
  Product,
  ProductsResponse,
  Category,
  ProductsParams,
} from "@/types/product";

const BASE_URL = "https://dummyjson.com";
const LIMIT = 20;

function getSignal() {
  const controller = new AbortController();
  setTimeout(() => controller.abort(), 15000);
  return controller.signal;
}

export async function getProducts({
  page = 1,
  search,
  category,
}: ProductsParams): Promise<ProductsResponse> {
  const skip = (page - 1) * LIMIT;

  let url: string;

  if (search) {
    url = `${BASE_URL}/products/search?q=${search}&limit=${LIMIT}&skip=${skip}`;
  } else if (category) {
    url = `${BASE_URL}/products/category/${category}?limit=${LIMIT}&skip=${skip}`;
  } else {
    url = `${BASE_URL}/products?limit=${LIMIT}&skip=${skip}`;
  }

  const res = await fetch(url, {
    next: { revalidate: 60 },
    signal: getSignal(),
  });

  if (!res.ok) {
    throw new Error("Failed to fetch products");
  }

  return res.json();
}

export async function getProductById(id: number): Promise<Product> {
  const res = await fetch(`${BASE_URL}/products/${id}`, {
    next: { revalidate: 60 },
    signal: getSignal(),
  });

  if (!res.ok) {
    throw new Error("Failed to fetch product");
  }

  return res.json();
}

export async function getCategories(): Promise<Category[]> {
  const res = await fetch(`${BASE_URL}/products/categories`, {
    cache: "force-cache",
    signal: getSignal(),
  });

  if (!res.ok) {
    throw new Error("Failed to fetch categories");
  }

  return res.json();
}
